<?php
// src/Entity/PlatTranslation.php

namespace App\Entity;

use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;
use Knp\DoctrineBehaviors\Contract\Entity\TranslationInterface;
use Knp\DoctrineBehaviors\Model\Translatable\TranslationTrait;

#[ORM\Entity]
class PlatTranslation implements TranslationInterface
{
  use TranslationTrait;

  #[ORM\Id]
  #[ORM\GeneratedValue]
  #[ORM\Column]
  private ?int $id = null;

  #[ORM\Column(length: 255)]
  private ?string $nom = null;

  #[ORM\Column(type: Types::TEXT, nullable: true)]
  private ?string $description = null;

  // --- NOUVEAU CHAMP ---
  #[ORM\Column(type: Types::TEXT, nullable: true)]
  private ?string $descriptionDetaillee = null;

  // --- Getters / Setters ---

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

  public function getDescriptionDetaillee(): ?string
  {
    return $this->descriptionDetaillee;
  }

  public function setDescriptionDetaillee(?string $descriptionDetaillee): static
  {
    $this->descriptionDetaillee = $descriptionDetaillee;
    return $this;
  }
}