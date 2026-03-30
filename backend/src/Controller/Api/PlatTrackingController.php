<?php
// src/Controller/Api/PlatTrackingController.php

namespace App\Controller\Api;

use App\Entity\Plat;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PlatTrackingController extends AbstractController
{
  #[Route('/api/plats/{id}/view', name: 'api_plat_track_view', methods: ['POST'])]
  public function trackView(Plat $plat, EntityManagerInterface $em): JsonResponse
  {
    $plat->setVues($plat->getVues() + 1);
    $em->flush();

    return new JsonResponse(['status' => 'success', 'vues' => $plat->getVues()]);
  }
}