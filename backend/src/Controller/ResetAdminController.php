<?php

namespace App\Controller;

use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Annotation\Route;

class ResetAdminController extends AbstractController
{
  #[Route('/super-reset', name: 'app_super_reset')]
  public function index(EntityManagerInterface $em, UserPasswordHasherInterface $hasher): Response
  {
    // 1. On cherche l'ancien admin
    $user = $em->getRepository(User::class)->findOneBy(['email' => 'admin@restaurant.com']);

    // 2. S'il n'existe pas, on le crée
    if (!$user) {
      $user = new User();
      $user->setEmail('admin@restaurant.com');
    }

    // 3. On force les données
    $user->setRoles(['ROLE_ADMIN']);

    // 4. On hache le mot de passe proprement
    $hashedPassword = $hasher->hashPassword($user, 'password123');
    $user->setPassword($hashedPassword);

    $em->persist($user);
    $em->flush();

    return new Response('<h1 style="color:green">ADMIN RÉINITIALISÉ !</h1><p>Login: admin@restaurant.com</p><p>Pass: password123</p><br><a href="/login">Aller à la connexion</a>');
  }
}