import { Routes } from '@angular/router';
import { FactorialComponent } from './factorial/factorial.component';
import { SumaComponent } from './suma/suma.component';

export const routes: Routes = [
  { path: '', redirectTo: 'factorial', pathMatch: 'full' },
  { path: 'factorial', component: FactorialComponent },
  { path: 'suma', component: SumaComponent },
];
