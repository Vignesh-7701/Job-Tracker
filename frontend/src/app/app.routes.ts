import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { JobListComponent } from './components/job-list/job-list.component';
import { JobFormComponent } from './components/job-form/job-form.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { ProfileComponent } from './components/profile/profile.component';
import { KanbanBoardComponent } from './components/kanban-board/kanban-board.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: '', component: DashboardComponent, canActivate: [authGuard] },
    { path: 'jobs', component: JobListComponent, canActivate: [authGuard] },
    { path: 'add-job', component: JobFormComponent, canActivate: [authGuard] },
    { path: 'edit-job/:id', component: JobFormComponent, canActivate: [authGuard] },
    { path: 'kanban', component: KanbanBoardComponent, canActivate: [authGuard] },
    { path: 'profile', component: ProfileComponent, canActivate: [authGuard] }
];
