import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login.component';
import { FormsModule } from '@angular/forms';
import { LoginformComponent } from './../loginform/loginform.component';
import { RegisterComponent } from './../register/register.component';
import {MatTabsModule} from '@angular/material/tabs';
@NgModule({
  imports: [CommonModule, FormsModule,  MatTabsModule],
  declarations: [LoginComponent, LoginformComponent, RegisterComponent]
})
export class LoginModule {}
