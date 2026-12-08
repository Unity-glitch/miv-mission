import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/home/home').then((m) => m.Home),
      },
      {
        path: 'churches',
        loadComponent: () => import('./pages/churches/churches').then((m) => m.Churches),
      },
      {
        path: 'about',
        loadComponent: () => import('./pages/about/about').then((m) => m.About),
      },
      {
        path: 'mission-fields',
        loadComponent: () =>
          import('./pages/mission-fields/mission-fields').then((m) => m.MissionFields),
      },
      {
        path: 'mission-fields/:id',
        loadComponent: () =>
          import('./pages/mission-fields/mission-field-details/mission-field-details').then(
            (m) => m.MissionFieldDetails,
          ),
      },
      {
        path: 'programs/:slug',
        loadComponent: () =>
          import('./pages/programs/program-details/program-details').then((m) => m.ProgramDetails),
      },
      {
        path: 'contact',
        loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
      },
      {
        path: 'donate',
        loadComponent: () => import('./pages/donate/donate').then((m) => m.Donate),
      },
      {
        path: 'training-mobilisation',
        loadComponent: () =>
          import('./pages/training-mobilisation/training-mobilisation').then(
            (m) => m.TrainingMobilisation,
          ),
      },
      {
        path: 'training-mobilisation',
        loadComponent: () =>
          import('./pages/training-mobilisation/training-mobilisation').then(
            (m) => m.TrainingMobilisation,
          ),
      },
      {
        path: 'training-mobilisation/:id',
        loadComponent: () =>
          import('./pages/training-mobilisation/training-details/training-details').then(
            (m) => m.TrainingDetails,
          ),
      },
      {
        path: 'outreaches',
        loadComponent: () => import('./pages/outreaches/outreaches').then((m) => m.Outreaches),
      },
    ],
  },
];
