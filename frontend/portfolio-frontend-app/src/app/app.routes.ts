import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { Projects } from './projects/projects';
import { ProjectDetail } from './projects/project-detail/project-detail';
import { JobExp } from './home-component/job-exp/job-exp';
import { Admin } from './admin/admin';
import { authRouteGuard } from './security/auth.guard';
import { EditPersonalInfo } from './admin/edit-personal-info/edit-personal-info';
import { EditJobExp } from './admin/edit-job-exp/edit-job-exp';
import { EditLearningExp } from './admin/edit-learning-exp/edit-learning-exp';
import { AddEditProject } from './admin/add-edit-project/add-edit-project';

export const routes: Routes = [
//general    
    {
        path: '',
        component:HomeComponent
    },
    {
        path: 'home',
        component:HomeComponent
    },
    {
        path: 'projects',
        component:Projects
    },
    {
        path: 'project/:Category/:id',
        component:ProjectDetail
    },
    {
        path: 'project/:id',
        component:ProjectDetail
    },
    {
        path:'job/:id',
        component:JobExp
    },

//admin pgs
    {
        path:'admin/login',
        component:Admin
    },
    //edit
    {
        path:'admin/edit/personal-info',
        component:EditPersonalInfo,
        canActivate: [authRouteGuard] 
    },
    {
        path:'admin/:action/job-exp/:id',
        component:EditJobExp,
        canActivate: [authRouteGuard] 
    },
    {
        path:'admin/:action/learning-exp/:id',
        component:EditLearningExp,
        canActivate: [authRouteGuard] 
    },
    {
        path:'admin/:action/project/:id',
        component:AddEditProject,
        canActivate: [authRouteGuard] 
    },
    //add
    {
        path:'admin/:action/project',
        component:AddEditProject,
        canActivate: [authRouteGuard] 
    },
    {
        path:'admin/:action/job-exp',
        component:EditJobExp,
        canActivate: [authRouteGuard] 
    },
    {
        path:'admin/:action/learning-exp',
        component:EditLearningExp,
        canActivate: [authRouteGuard] 
    },
];

