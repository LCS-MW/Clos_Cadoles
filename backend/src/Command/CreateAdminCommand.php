<?php

namespace App\Command;

use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

#[AsCommand(
  name: 'app:create-admin',
  description: 'Crée un admin user',
)]
class CreateAdminCommand extends Command
{
  public function __construct(
    private UserPasswordHasherInterface $hasher,
    private EntityManagerInterface $entityManager
  ) {
    parent::__construct();
  }

  protected function execute(InputInterface $input, OutputInterface $output): int
  {
    $existing = $this->entityManager->getRepository(User::class)->findOneBy(['email' => 'admin@restaurant.com']);
    if ($existing) {
      $this->entityManager->remove($existing);
      $this->entityManager->flush();
    }

    $user = new User();
    $user->setEmail('admin@restaurant.com');
    $user->setRoles(['ROLE_ADMIN']);

    $password = $this->hasher->hashPassword($user, 'password123');
    $user->setPassword($password);

    $this->entityManager->persist($user);
    $this->entityManager->flush();

    $output->writeln('<info>Admin créé avec succès !</info>');
    $output->writeln('Email: admin@restaurant.com');
    $output->writeln('Pass:  password123');

    return Command::SUCCESS;
  }
}