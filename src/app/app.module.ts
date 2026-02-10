import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { RouterModule } from '@angular/router';
import { LoginComponent } from './Pages/login/login.component';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HttpHeaders } from '@angular/common/http';
import { UsersService } from './Services/users/users.service';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { SuperAdminComponent } from './Pages/SuperAdmin/super-admin/super-admin.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { SidbarComponent } from './Pages/SuperAdmin/sidbar/sidbar.component';
import { NavbarComponent } from './Pages/SuperAdmin/navbar/navbar.component';
import { ProfileComponent } from './Pages/SuperAdmin/profile/profile.component';
import { DashboardComponent } from './Pages/SuperAdmin/dashboard/dashboard.component';
import { FichierComponent } from './Pages/SuperAdmin/fichier/fichier.component';
import { MatButtonModule } from '@angular/material/button';
import { FileService } from './Services/File/file.service';
import { AuthInterceptorProviders } from './Services/users/user.interceptor';
import { employeeGuard } from './Guard/employee/employee.guard';
import { EmployeeComponent } from './Pages/employee/employee/employee.component';
import { DashboardEmployeeComponent } from './Pages/employee/dashboard-employee/dashboard-employee.component';
import { ForgetPasswordComponent } from './Pages/forget-password/forget-password.component';
import { UpdatepasswordComponent } from './Pages/updatepassword/updatepassword.component';
import { VerifEmailComponent } from './Pages/verif-email/verif-email.component';
import { CalenderComponent } from './Pages/SuperAdmin/calender/calender.component';
import { FullCalendarModule } from '@fullcalendar/angular';
import { MatSelectModule } from '@angular/material/select';
import { InscriptionComponent } from './Pages/SuperAdmin/inscription/inscription.component';
import { JourFeriersService } from './Services/jour_feriers/jour-feriers.service';
import { MatCardModule } from '@angular/material/card';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { ModifierMotPasseComponent } from './Pages/SuperAdmin/modifier-mot-passe/modifier-mot-passe.component';
import { CongesComponent } from './Pages/SuperAdmin/conges/conges.component';
import { DemandeCongesComponent } from './Pages/employee/demande-conges/demande-conges.component';
import { ResultatCongeComponent } from './Pages/employee/resultat-conge/resultat-conge.component';
import { SidbarEmployeeComponent } from './Pages/employee/sidbar-employee/sidbar-employee.component';
import { ModifierProfilAdminComponent } from './Pages/SuperAdmin/modifier-profil-admin/modifier-profil-admin.component';
import { ModifierProfilEmployeeComponent } from './Pages/employee/modifier-profil-employee/modifier-profil-employee.component';
import { ModifierMotdePasseEmployeeComponent } from './Pages/employee/modifier-motde-passe-employee/modifier-motde-passe-employee.component';
import { CommonModule } from '@angular/common';
import { ProfileEmployeeComponent } from './Pages/employee/profile-employee/profile-employee.component';
import { EmployeedetailsComponent } from './Pages/SuperAdmin/employeedetails/employeedetails.component';
import { JourFerierEmpComponent } from './Pages/employee/jour-ferier-emp/jour-ferier-emp.component';
import { FiltrageDatasetsComponent } from './Pages/SuperAdmin/filtrage-datasets/filtrage-datasets.component';
import { ErrorComponent } from './Pages/error/error.component';
import { UpdatePassword3Component } from './Pages/employee/update-password3/update-password3.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    SuperAdminComponent,
    SidbarComponent,
    NavbarComponent,
    ProfileComponent,
    DashboardComponent,
    FichierComponent,
    EmployeeComponent,
    DashboardEmployeeComponent,
    ForgetPasswordComponent,
    UpdatepasswordComponent,
    VerifEmailComponent,
    CalenderComponent,
    InscriptionComponent,
    ModifierMotPasseComponent,
    CongesComponent,
    DemandeCongesComponent,
    ResultatCongeComponent,
    SidbarEmployeeComponent,
    ModifierProfilAdminComponent,
    ModifierProfilEmployeeComponent,
    ModifierMotdePasseEmployeeComponent,
    ProfileEmployeeComponent,
    EmployeedetailsComponent,
    JourFerierEmpComponent,
    FiltrageDatasetsComponent,
    ErrorComponent,
    UpdatePassword3Component,
  ],
  imports: [
    BrowserModule,
    CommonModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    BrowserAnimationsModule,
    RouterModule,
    FullCalendarModule,

    // ✅ Angular Material Modules
    MatSnackBarModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatCardModule,
    MatMenuModule, // for mat-menu, matMenuTriggerFor
    MatIconModule  // for mat-icon
  ],
  providers: [
    UsersService,
    employeeGuard,
    FileService,
    JourFeriersService,
    { provide: 'HEADERS', useValue: new HttpHeaders({ 'Content-Type': 'application/json' }) },
    AuthInterceptorProviders,
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
