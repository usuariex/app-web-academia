import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { AdmissionComponent } from './pages/admission/admission.component';
import { StudyPlanComponent } from './pages/study-plan/study-plan.component';



export const  routes: Routes = [
  { path: '',redirectTo:'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  {path: 'admision', component: AdmissionComponent},
  {path: 'formacion-academica', component:StudyPlanComponent}

  ];
