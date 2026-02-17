<?php

namespace App\Controller\Admin;

use App\Entity\Plat;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractCrudController;
use EasyCorp\Bundle\EasyAdminBundle\Field\IdField;
use EasyCorp\Bundle\EasyAdminBundle\Field\TextField;
use EasyCorp\Bundle\EasyAdminBundle\Field\TextEditorField;
use EasyCorp\Bundle\EasyAdminBundle\Field\MoneyField;
use EasyCorp\Bundle\EasyAdminBundle\Field\ImageField;
use EasyCorp\Bundle\EasyAdminBundle\Field\ChoiceField;
use EasyCorp\Bundle\EasyAdminBundle\Field\ArrayField;
use EasyCorp\Bundle\EasyAdminBundle\Field\BooleanField;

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
            ->setEntityLabelInPlural('Plats');
    }

    public function configureFields(string $pageName): iterable
    {
        return [
            IdField::new('id')->hideOnIndex()->hideOnForm(),

            TextField::new('nom', 'Nom du plat'),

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

            TextEditorField::new('description', 'Description')
                ->hideOnIndex()
                ->setHelp('Une description courte et appétissante.'),

            TextField::new('prix', 'Prix'),

            ImageField::new('image', 'Photo')
                ->setBasePath('/images/plats')
                ->onlyOnIndex(),

            TextField::new('imageFile', 'Photo du plat')
                ->setFormType(\Vich\UploaderBundle\Form\Type\VichImageType::class)
                ->setFormTypeOptions([
                    'allow_delete' => false,
                    'download_uri' => false,
                ])
                ->onlyOnForms(),

            ArrayField::new('allergenes', 'Allergènes')->hideOnIndex(),

            BooleanField::new('isVisible', 'Visible'),
        ];
    }
}