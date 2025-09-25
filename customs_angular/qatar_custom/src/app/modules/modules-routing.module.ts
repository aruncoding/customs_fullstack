import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { QatarCustomManagementComponent } from './qatar-custom-management/qatar-custom-management.component';
import { UserManagementComponent } from './qatar-custom-management/user-management/user-management.component';
import { RolesComponent } from './qatar-custom-management/user-management/roles/roles.component';
import { UsersComponent } from './qatar-custom-management/user-management/users/users.component';
import { PermissionsComponent } from './qatar-custom-management/user-management/permissions/permissions.component';
import { AddUsersComponent } from './qatar-custom-management/user-management/users/add-users/add-users.component';
import { NewLogsComponent } from './qatar-custom-management/new-logs/new-logs.component';
import { AddLogsComponent } from './qatar-custom-management/new-logs/add-logs/add-logs.component';
import { WarehouseManagementComponent } from './qatar-custom-management/warehouse-management/warehouse-management.component';

const routes: Routes = [
    {path:'',component:QatarCustomManagementComponent,
   children:[
      {
        path: 'usersmanagement',
        component: UserManagementComponent, 
      },
      {
        path: 'new-logs',
        component: NewLogsComponent, 
      },
      {
        path: 'add-logs',
        component: AddLogsComponent, 
      },
       {
        path: 'add-logs/:id',
        component: AddLogsComponent, 
      },
      {
        path:'roles',
        component :RolesComponent 
      },
       {
        path:'users',
        component :UsersComponent 
      },
        {
        path:'add-users',
        component :AddUsersComponent 
      },
       {
        path: 'add-users/:id',
        component: AddUsersComponent,
      },
       {
        path:'permissions',
        component :PermissionsComponent 
      },
      {
        path:'warehouse-management',
        component : WarehouseManagementComponent
      }
   ]
   },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ModulesRoutingModule { }
