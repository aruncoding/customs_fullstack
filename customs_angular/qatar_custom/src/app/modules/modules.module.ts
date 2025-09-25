import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ModulesRoutingModule } from './modules-routing.module';
import { QatarCustomManagementComponent } from './qatar-custom-management/qatar-custom-management.component';
import { SharedModule } from '../shared/shared.module';
import { UsersComponent } from './qatar-custom-management/user-management/users/users.component';
import { RolesComponent } from './qatar-custom-management/user-management/roles/roles.component';
import { PermissionsComponent } from './qatar-custom-management/user-management/permissions/permissions.component';
import { AgGridModule } from 'ag-grid-angular';
import { ToastrModule } from 'ngx-toastr';
import { AddUsersComponent } from './qatar-custom-management/user-management/users/add-users/add-users.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { UserActionComponent } from './qatar-custom-management/user-management/users/user-action/user-action.component';
import { NewLogsComponent } from './qatar-custom-management/new-logs/new-logs.component';
import { AddLogsComponent } from './qatar-custom-management/new-logs/add-logs/add-logs.component';
import { NewActionLogComponent } from './qatar-custom-management/new-logs/new-action-log/new-action-log.component';
import { WarehouseManagementComponent } from './qatar-custom-management/warehouse-management/warehouse-management.component';
import { WarehouseItemlistComponent } from './qatar-custom-management/warehouse-management/warehouse-itemlist/warehouse-itemlist.component';
import { MatDialogModule } from '@angular/material/dialog';


@NgModule({
  declarations: [
    QatarCustomManagementComponent,
    UsersComponent,
    RolesComponent,
    PermissionsComponent,
    AddUsersComponent,
    UserActionComponent,
    NewLogsComponent,
    AddLogsComponent,
    NewActionLogComponent,
    WarehouseManagementComponent,
    WarehouseItemlistComponent
  ],
  imports: [
    CommonModule,
    ModulesRoutingModule,
    ReactiveFormsModule,
      MatDialogModule,
    SharedModule,
    AgGridModule,
        ToastrModule.forRoot({     // 👈 Global toastr config
      timeOut: 3000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
    }),
    // BrowserAnimationsModule, // Required for Angular Material animations
    FormsModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  
})
export class ModulesModule { }
