<?php

namespace App\Controller\Admin;

use App\Entity\Plat;
use App\Form\AdminTranslationsType;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractCrudController;
use EasyCorp\Bundle\EasyAdminBundle\Field\IdField;
use EasyCorp\Bundle\EasyAdminBundle\Field\TextField;
use EasyCorp\Bundle\EasyAdminBundle\Field\ImageField;
use EasyCorp\Bundle\EasyAdminBundle\Field\ChoiceField;
use EasyCorp\Bundle\EasyAdminBundle\Field\BooleanField;
use EasyCorp\Bundle\EasyAdminBundle\Field\Field;
use EasyCorp\Bundle\EasyAdminBundle\Field\IntegerField;
use EasyCorp\Bundle\EasyAdminBundle\Field\FormField;

class PlatCrudController extends AbstractCrudController
{
    public static function getEntityFqcn(): string
    {
        return Plat::class;
    }

    public function configureCrud(\EasyCorp\Bundle\EasyAdminBundle\Config\Crud $crud): \EasyCorp\Bundle\EasyAdminBundle\Config\Crud
    {
        return $crud
            ->setPageTitle('index', 'Gestion de la Carte')
            ->setPageTitle('new', 'Ajouter un Plat')
            ->setPageTitle('edit', 'Modifier un Plat')
            ->setEntityLabelInSingular('Plat')
            ->setEntityLabelInPlural('Plats')
            ->setDefaultSort(['vues' => 'DESC']);
    }

    public function configureFields(string $pageName): iterable
    {
        return [
            IdField::new('id')->hideOnForm()->hideOnIndex(),

            IntegerField::new('vues', 'Vues')
                ->onlyOnIndex()
                ->setSortable(true)
                ->formatValue(function ($value) {
                    return $value . ' vues';
                }),

            FormField::addPanel('Informations Principales'),

            TextField::new('nom', 'Nom du plat (Admin)')
                ->hideOnForm()
                ->setSortable(false),

            Field::new('translations', 'Traductions (Textes)')
                ->setFormType(AdminTranslationsType::class)
                ->setFormTypeOptions([
                    'locale_labels' => [
                        'fr' => 'Français',
                        'en' => 'Anglais',
                    ],
                ])
                ->onlyOnForms()
                ->setHelp('Saisissez le nom, la description courte (carte) et la description détaillée (modale) dans chaque langue.'),

            ChoiceField::new('category', 'Catégorie')
                ->setChoices([
                    'Entrées' => 'entree',
                    'Plats' => 'plat',
                    'Desserts' => 'dessert',
                ]),

            ChoiceField::new('type', 'Régime / Type')
                ->setChoices([
                    'Viandes' => 'viande',
                    'Poissons' => 'poisson',
                    'Végétarien' => 'vegetarien',
                ]),

            TextField::new('prix', 'Prix'),

            ChoiceField::new('allergenes', 'Allergènes')
                ->setChoices([
                    'Gluten' => 'gluten',
                    'Crustacés' => 'crustaceans',
                    'Œufs' => 'eggs',
                    'Poissons' => 'fish',
                    'Arachides' => 'peanuts',
                    'Soja' => 'soybeans',
                    'Lait (Lactose)' => 'milk',
                    'Fruits à coque' => 'nuts',
                    'Céleri' => 'celery',
                    'Moutarde' => 'mustard',
                    'Graines de sésame' => 'sesame',
                    'Sulfites' => 'sulphites',
                    'Lupin' => 'lupin',
                    'Mollusques' => 'molluscs',
                ])
                ->allowMultipleChoices()
                ->setHelp('Sélectionnez les allergènes présents dans ce plat.')
                ->hideOnIndex(),

            BooleanField::new('isVisible', 'En Ligne'),

            // --- SECTION : GALERIE PHOTOS ---
            FormField::addPanel('Galerie Photos'),

            ImageField::new('image', 'Photo Principale')
                ->setBasePath('/images/plats')
                ->onlyOnIndex(),

            TextField::new('imageFile', 'Photo 1 Principale')
                ->setFormType(\Vich\UploaderBundle\Form\Type\VichImageType::class)
                ->setFormTypeOptions([
                    'allow_delete' => false,
                    'download_uri' => false,
                ])
                ->onlyOnForms(),

            TextField::new('image2File', 'Photo 2')
                ->setFormType(\Vich\UploaderBundle\Form\Type\VichImageType::class)
                ->setFormTypeOptions([
                    'allow_delete' => true,
                    'delete_label' => 'Supprimer cette photo',
                    'download_uri' => false,
                    'required' => false
                ])
                ->onlyOnForms(),

            TextField::new('image3File', 'Photo 3')
                ->setFormType(\Vich\UploaderBundle\Form\Type\VichImageType::class)
                ->setFormTypeOptions([
                    'allow_delete' => true,
                    'delete_label' => 'Supprimer cette photo',
                    'download_uri' => false,
                    'required' => false
                ])
                ->onlyOnForms(),
        ];
    }
}