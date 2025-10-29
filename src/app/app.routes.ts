import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../features/jokes/ui/pages/view/view.page').then((m) => m.ViewPageComponent),
  },
  {
    path: 'create',
    loadComponent: () =>
      import('../features/jokes/ui/pages/create/create.page').then((m) => m.CreatePageComponent),
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];
