<?php
// src/Entity/Plat.php

namespace App\Entity;

use ApiPlatform\Metadata\ApiResource;
use ApiPlatform\Metadata\Get;
use ApiPlatform\Metadata\GetCollection;
use App\Repository\PlatRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;
use Knp\DoctrineBehaviors\Contract\Entity\TranslatableInterface;
use Knp\DoctrineBehaviors\Model\Translatable\TranslatableTrait;
use Symfony\Component\HttpFoundation\File\File;
use Symfony\Component\Serializer\Annotation\Groups;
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
class Plat implements TranslatableInterface
{
    use TranslatableTrait;

    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    #[Groups(['plat:read'])]
    private ?int $id = null;

    #[ORM\Column(length: 50)]
    #[Groups(['plat:read'])]
    private ?string $prix = null;

    #[ORM\Column(length: 50)]
    #[Groups(['plat:read'])]
    private ?string $category = null;

    #[ORM\Column(length: 50, nullable: true)]
    #[Groups(['plat:read'])]
    private ?string $type = null;

    #[ORM\Column(length: 255, nullable: true)]
    private ?string $image = null;

    #[Vich\UploadableField(mapping: 'plats_images', fileNameProperty: 'image')]
    private ?File $imageFile = null;

    #[ORM\Column(nullable: true)]
    private ?\DateTimeImmutable $updatedAt = null;

    #[ORM\Column(nullable: true)]
    #[Groups(['plat:read'])]
    private ?array $allergenes = null;

    #[ORM\Column]
    #[Groups(['plat:read'])]
    private ?bool $isVisible = null;

    // --- NOUVEAUX CHAMPS POUR LA MODALE ET LE TRACKING ---

    #[ORM\Column(type: 'integer', options: ['default' => 0])]
    #[Groups(['plat:read'])]
    private int $vues = 0;

    #[Vich\UploadableField(mapping: 'plats_images', fileNameProperty: 'image2')]
    private ?File $image2File = null;

    #[ORM\Column(type: 'string', length: 255, nullable: true)]
    private ?string $image2 = null;

    #[Vich\UploadableField(mapping: 'plats_images', fileNameProperty: 'image3')]
    private ?File $image3File = null;

    #[ORM\Column(type: 'string', length: 255, nullable: true)]
    private ?string $image3 = null;


    // --- METHODES MAGIQUES POUR LES TRADUCTIONS (API PLATFORM) ---

    #[Groups(['plat:read'])]
    public function getNom(): ?string
    {
        return $this->translate()->getNom();
    }

    #[Groups(['plat:read'])]
    public function getDescription(): ?string
    {
        return $this->translate()->getDescription();
    }

    #[Groups(['plat:read'])]
    public function getDescriptionDetaillee(): ?string
    {
        return $this->translate()->getDescriptionDetaillee();
    }

    // --- GETTERS / SETTERS ---

    public function getId(): ?int
    {
        return $this->id;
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

    // --- Images (VichUploader) ---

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

    // Image 2
    public function setImage2File(?File $image2File = null): void
    {
        $this->image2File = $image2File;
        if (null !== $image2File) {
            $this->updatedAt = new \DateTimeImmutable();
        }
    }
    public function getImage2File(): ?File
    {
        return $this->image2File;
    }
    public function setImage2(?string $image2): self
    {
        $this->image2 = $image2;
        return $this;
    }
    public function getImage2(): ?string
    {
        return $this->image2;
    }
    #[Groups(['plat:read'])]
    public function getImage2Url(): ?string
    {
        return $this->image2 ? '/images/plats/' . $this->image2 : null;
    }

    // Image 3
    public function setImage3File(?File $image3File = null): void
    {
        $this->image3File = $image3File;
        if (null !== $image3File) {
            $this->updatedAt = new \DateTimeImmutable();
        }
    }
    public function getImage3File(): ?File
    {
        return $this->image3File;
    }
    public function setImage3(?string $image3): self
    {
        $this->image3 = $image3;
        return $this;
    }
    public function getImage3(): ?string
    {
        return $this->image3;
    }
    #[Groups(['plat:read'])]
    public function getImage3Url(): ?string
    {
        return $this->image3 ? '/images/plats/' . $this->image3 : null;
    }

    // --- Autres Getters/Setters ---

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

    public function getVues(): int
    {
        return $this->vues;
    }
    public function setVues(int $vues): self
    {
        $this->vues = $vues;
        return $this;
    }
    public function incrementVues(): self
    {
        $this->vues++;
        return $this;
    }
}