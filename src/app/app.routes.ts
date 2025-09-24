import { Routes } from '@angular/router';
import { ContactComponent } from './pages/contact.component';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home.component').then(m => m.HomeComponent) },
  { path: 'about', loadComponent: () => import('./pages/about.component').then(m => m.AboutComponent) },
  
   //{ path: 'contact', component: ContactComponent }
   {path: 'contact',
    loadComponent: () =>
      import('./pages/contact.component').then(m => m.ContactComponent)
  },
  { path: 'services', loadComponent: () => import('./pages/services/services.component').then(m => m.ServicesComponent) },
  { path: 'day-habilitation', loadComponent: () => import('./pages/services/day-habilitation/day-habilitation.component').then(m => m.DayHabilitationComponent) },
  { path: 'in-home', loadComponent: () => import('./pages/services/in-home/in-home.component').then(m => m.InHomeComponent) },
  { path: 'residential', loadComponent: () => import('./pages/services/residential/residential.component').then(m => m.ResidentialComponent) },
  { path: '', redirectTo: 'contact', pathMatch: 'full' }

];
