import { FiltrageDatasetsComponent } from './Pages/SuperAdmin/filtrage-datasets/filtrage-datasets.component';
import { ModifierMotdePasseEmployeeComponent } from './Pages/employee/modifier-motde-passe-employee/modifier-motde-passe-employee.component';
import { ModifierMotPasseComponent } from './Pages/SuperAdmin/modifier-mot-passe/modifier-mot-passe.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './Pages/login/login.component';
import { SuperAdminComponent } from './Pages/SuperAdmin/super-admin/super-admin.component';
import { ProfileComponent } from './Pages/SuperAdmin/profile/profile.component';
import { DashboardComponent } from './Pages/SuperAdmin/dashboard/dashboard.component';
import { FichierComponent } from './Pages/SuperAdmin/fichier/fichier.component';
import { adminGuard } from './Guard/Admin/admin.guard';
import { EmployeeComponent } from './Pages/employee/employee/employee.component';
import { employeeGuard } from './Guard/employee/employee.guard';
import { DashboardEmployeeComponent } from './Pages/employee/dashboard-employee/dashboard-employee.component';
import { ProfileEmployeeComponent } from './Pages/employee/profile-employee/profile-employee.component';
import { ForgetPasswordComponent } from './Pages/forget-password/forget-password.component';
import { UpdatepasswordComponent } from './Pages/updatepassword/updatepassword.component';
import { VerifEmailComponent } from './Pages/verif-email/verif-email.component';
import { CalenderComponent } from './Pages/SuperAdmin/calender/calender.component';
import { InscriptionComponent } from './Pages/SuperAdmin/inscription/inscription.component';
import { CongesComponent } from './Pages/SuperAdmin/conges/conges.component';
import { DemandeCongesComponent } from './Pages/employee/demande-conges/demande-conges.component';
import { ResultatCongeComponent } from './Pages/employee/resultat-conge/resultat-conge.component';
import { ModifierProfilAdminComponent } from './Pages/SuperAdmin/modifier-profil-admin/modifier-profil-admin.component';
import { ModifierProfilEmployeeComponent } from './Pages/employee/modifier-profil-employee/modifier-profil-employee.component';
import { EmployeedetailsComponent } from './Pages/SuperAdmin/employeedetails/employeedetails.component';
import { JourFerierEmpComponent } from './Pages/employee/jour-ferier-emp/jour-ferier-emp.component';
import { ErrorComponent } from './Pages/error/error.component';
import { UpdatePassword3Component } from './Pages/employee/update-password3/update-password3.component';
const routes: Routes = [
  { path: 'forgetPassword', component: ForgetPasswordComponent },
  { path: 'updatepassword/:id', component: UpdatepasswordComponent },
  { path: 'Verif/:id', component: VerifEmailComponent },
  { path: 'error', component: ErrorComponent },
  {
    path: 'admin', component: SuperAdminComponent, canActivate: [adminGuard], children: [
      { path: '', component: DashboardComponent },
      { path: 'profile', component: ProfileComponent },
      { path: 'Fichier', component: FiltrageDatasetsComponent },
      { path: 'netoyage', component: FichierComponent },
      { path: 'AjouteEmployee', component: InscriptionComponent },
      { path: 'Calender', component: CalenderComponent },
      { path: 'ModifierMotdePasse/:id', component: ModifierMotPasseComponent },
      { path: 'ModifierProfil/:id', component: ModifierProfilAdminComponent },
      { path: 'Conges', component: CongesComponent },
      { path: "employee/:id", component: EmployeedetailsComponent },

    ]
  },
  {
    path: 'employee', component: EmployeeComponent, canActivate: [employeeGuard], children: [
      { path: '', component: DashboardEmployeeComponent },
      { path: 'profile', component: ProfileEmployeeComponent },
      { path: 'DemandeConge', component: DemandeCongesComponent },
      { path: 'resultat', component: ResultatCongeComponent },
      { path: 'ModifierProfile/:id', component: ModifierProfilEmployeeComponent },
      { path: 'ModifierMotdePasse/:id', component: ModifierMotdePasseEmployeeComponent },
      // { path: 'updatePassword/:id', component: UpdatePassword3Component },
      { path: 'JourFerier', component: JourFerierEmpComponent },
    ]
  },
  { path: 'employee/updatePassword/:id', component: UpdatePassword3Component, canActivate: [employeeGuard] },

  { path: 'login', component: LoginComponent },
  { path: '**', redirectTo: 'login', pathMatch: 'full' }



];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
