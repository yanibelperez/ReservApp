import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'bienvenida',
    loadComponent: () => import('./bienvenida/bienvenida.page').then((m) => m.BienvenidaPage),
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'restaurantes',
    loadComponent: () => import('./restaurantes/restaurantes.page').then((m) => m.RestaurantesPage),
  },
  {
    path: 'reservas',
    loadComponent: () => import('./reservas/reservas.page').then((m) => m.ReservasPage),
  },
  {
    path: 'mis-reservas',
    loadComponent: () => import('./mis-reservas/mis-reservas.page').then((m) => m.MisReservasPage),
  },
  {
    path: 'confirmacion',
    loadComponent: () => import('./confirmacion/confirmacion.page').then((m) => m.ConfirmacionPage),
  },
  {
    path: 'perfil',
    loadComponent: () => import('./perfil/perfil.page').then((m) => m.PerfilPage),
  },
  {
    path: '',
    redirectTo: 'bienvenida',
    pathMatch: 'full',
  },
];
