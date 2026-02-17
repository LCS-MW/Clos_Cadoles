<?php

namespace App\Entity;

use App\Repository\PlatRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;
use ApiPlatform\Metadata\ApiResource;
use ApiPlatform\Metadata\Get;
use ApiPlatform\Metadata\GetCollection;
use Symfony\Component\Serializer\Annotation\Groups;
use Symfony\Component\HttpFoundation\File\File;
use Vich\UploaderBundle\Mapping\Annotation as Vich;

#[ORM\Entity(repositoryClass: PlatRepository::class)]
#[Vich\Uploadable]
#[ApiResource(
    operations: [
        new Get(normalizationContext: ['groups' => ['plat:read']]),
        new GetCollection(normalizationContext: ['groups' => ['plat:read']])
    ],
    paginationEnabled: false
)]
class Plat
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    #[Groups(['plat:read'])]
    private ?int $id = null;

    #[ORM\Column(length: 255)]
    #[Groups(['plat:read'])]
    private ?string $nom = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    #[Groups(['plat:read'])]
    private ?string $description = null;

    #[ORM\Column(length: 50)]
    #[Groups(['plat:read'])]
    private ?string $prix = null;

    #[ORM\Column(length: 50)]
    #[Groups(['plat:read'])]
    private ?string $category = null;

    // --- LE CHAMP POUR LE FILTRE ---
    #[ORM\Column(length: 50, nullable: true)] // nullable: true pour que la migration accepte tes plats déjà existants
    #[Groups(['plat:read'])]
    private ?string $type = null;

    // --- GESTION IMAGE ---
    #[ORM\Column(length: 255, nullable: true)]
    private ?string $image = null;

    #[Vich\UploadableField(mapping: 'plats_images', fileNameProperty: 'image')]
    private ?File $imageFile = null;

    #[ORM\Column(nullable: true)]
    private ?\DateTimeImmutable $updatedAt = null;

    // --- AUTRES ---
    #[ORM\Column(nullable: true)]
    #[Groups(['plat:read'])]
    private ?array $allergenes = null;

    #[ORM\Column]
    #[Groups(['plat:read'])]
    private ?bool $isVisible = null;

    // --- GETTERS / SETTERS ---

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getNom(): ?string
    {
        return $this->nom;
    }
    public function setNom(string $nom): static
    {
        $this->nom = $nom;
        return $this;
    }

    public function getDescription(): ?string
    {
        return $this->description;
    }
    public function setDescription(?string $description): static
    {
        $this->description = $description;
        return $this;
    }

    public function getPrix(): ?string
    {
        return $this->prix;
    }
    public function setPrix(string $prix): static
    {
        $this->prix = $prix;
        return $this;
    }

    public function getCategory(): ?string
    {
        return $this->category;
    }
    public function setCategory(string $category): static
    {
        $this->category = $category;
        return $this;
    }

    public function getType(): ?string
    {
        return $this->type;
    }
    public function setType(?string $type): static
    {
        $this->type = $type;
        return $this;
    }

    public function setImageFile(?File $imageFile = null): void
    {
        $this->imageFile = $imageFile;
        if (null !== $imageFile) {
            $this->updatedAt = new \DateTimeImmutable();
        }
    }
    public function getImageFile(): ?File
    {
        return $this->imageFile;
    }

    public function setImage(?string $image): void
    {
        $this->image = $image;
    }
    public function getImage(): ?string
    {
        return $this->image;
    }

    #[Groups(['plat:read'])]
    public function getImageUrl(): ?string
    {
        return $this->image ? '/images/plats/' . $this->image : null;
    }

    public function setImageUrl(?string $imageUrl): self
    {
        return $this;
    }

    public function getAllergenes(): ?array
    {
        return $this->allergenes;
    }
    public function setAllergenes(?array $allergenes): static
    {
        $this->allergenes = $allergenes;
        return $this;
    }

    public function isIsVisible(): ?bool
    {
        return $this->isVisible;
    }
    public function setIsVisible(bool $isVisible): static
    {
        $this->isVisible = $isVisible;
        return $this;
    }
}