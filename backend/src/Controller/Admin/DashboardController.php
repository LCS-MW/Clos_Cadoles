<?php
namespace App\Controller\Admin;

use App\Entity\Plat;
use Doctrine\ORM\EntityManagerInterface;
use EasyCorp\Bundle\EasyAdminBundle\Config\Dashboard;
use EasyCorp\Bundle\EasyAdminBundle\Config\MenuItem;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractDashboardController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class DashboardController extends AbstractDashboardController
{
    public function __construct(private EntityManagerInterface $entityManager)
    {
    }

    #[Route('/admin', name: 'admin')]
    public function index(): Response
    {
        $plats = $this->entityManager->getRepository(Plat::class)->findBy([], ['vues' => 'DESC'], 5);

        $tousLesPlats = $this->entityManager->getRepository(Plat::class)->findAll();
        $totalVues = 0;
        foreach ($tousLesPlats as $p) {
            $totalVues += $p->getVues();
        }

        return $this->render('admin/dashboard.html.twig', [
            'plats' => $plats,
            'totalVues' => $totalVues
        ]);
    }

    public function configureDashboard(): Dashboard
    {
        return Dashboard::new()
            ->setTitle('Le Restaurant - Administration');
    }

    public function configureMenuItems(): iterable
    {
        yield MenuItem::linkToDashboard('Tableau de bord', 'fa fa-chart-line');
        yield MenuItem::linkToCrud('Carte & Plats', 'fas fa-utensils', Plat::class);
    }

    #[Route('/admin/reset-stats', name: 'admin_reset_stats')]
    public function resetStats(): Response
    {
        $plats = $this->entityManager->getRepository(Plat::class)->findAll();

        foreach ($plats as $plat) {
            $plat->setVues(0);
        }

        $this->entityManager->flush();

        $this->addFlash('success', 'Toutes les statistiques ont été remises à zéro avec succès.');

        return $this->redirectToRoute('admin');
    }
}