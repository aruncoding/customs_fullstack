import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './header/header.component';
import { LeftSidemenuBarComponent } from './left-sidemenu-bar/left-sidemenu-bar.component';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { AuthService } from './services/auth.service';



@NgModule({
  declarations: [
    HeaderComponent,
    LeftSidemenuBarComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    HttpClientModule
  ],
   providers: [AuthService],
   exports: [LeftSidemenuBarComponent, HeaderComponent]
})
export class SharedModule { }
