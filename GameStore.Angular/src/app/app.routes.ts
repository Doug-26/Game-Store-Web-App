import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
    title: 'Home',
  },
  {
    path: 'games',
    loadChildren: () => import('./features/games/game.routes').then((m) => m.gameRoutes),
    title: 'Games',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
