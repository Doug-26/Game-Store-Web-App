import { Routes } from '@angular/router';

export const gameRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./game-list/game-list').then((m) => m.GameList),
    title: 'Game List',
  },
  {
    path: 'new',
    loadComponent: () => import('./game-form/game-form').then((m) => m.GameForm),
    title: 'Create Game',
  },
  {
    path: ':id',
    loadComponent: () => import('./game-details/game-details').then((m) => m.GameDetails),
    title: 'Game Details',
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./game-form/game-form').then((m) => m.GameForm),
    title: 'Edit Game',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
