import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule }   from '@angular/forms';

import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';

////
import { RestangularModule, Restangular } from 'ngx-restangular';

//////
export function RestangularConfigFactory(RestangularProvider) {
  RestangularProvider.setBaseUrl('http://api.restngx.local/v1');
  RestangularProvider.setDefaultHeaders({ Authorization: 'Bearer UDXPx-Xko0w4BRKajozCVy20X11MRZs1' });
}

const appRoutes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'home', component: HomeComponent },
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  }
];

@NgModule({
  declarations: [AppComponent, HomeComponent, LoginComponent],
  imports: [BrowserModule, RouterModule.forRoot(appRoutes), RestangularModule.forRoot(RestangularConfigFactory), FormsModule],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
