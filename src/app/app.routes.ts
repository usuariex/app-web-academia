import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { AdmisionComponent } from './pages/admision/admision.component';
import { FormacionComponent } from './pages/formacion/formacion.component';


export const  routes: Routes = [
  { path: '',redirectTo:'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  {path: 'admision', component: AdmisionComponent},
  {path: 'formacion-academica', component:FormacionComponent}

  ];
