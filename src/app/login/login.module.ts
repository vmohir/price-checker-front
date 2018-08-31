import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login.component';
import { FormsModule } from '@angular/forms';
import { LoginformComponent } from './../loginform/loginform.component';
import { RegisterComponent } from './../register/register.component';
@NgModule({
  imports: [CommonModule, FormsModule],
  declarations: [LoginComponent, LoginformComponent, RegisterComponent]
})
export class LoginModule {}
