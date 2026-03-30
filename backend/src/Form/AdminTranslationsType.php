<?php

namespace App\Form;

use A2lix\TranslationFormBundle\Form\Type\TranslationsType;
use Symfony\Component\Form\AbstractType;
use Symfony\Component\OptionsResolver\OptionsResolver;

class AdminTranslationsType extends AbstractType
{
  public function configureOptions(OptionsResolver $resolver): void
  {
    $resolver->setDefined([
      'allow_add',
      'allow_delete',
      'delete_empty',
      'entry_options',
      'prototype_name',
    ]);
  }

  public function getParent(): string
  {
    return TranslationsType::class;
  }
}