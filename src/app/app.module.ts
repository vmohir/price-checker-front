import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { HttpClientModule } from '@angular/common/http/';
import { SimpleNotificationsModule } from 'angular2-notifications';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { RestangularModule, Restangular } from 'ngx-restangular';
import { MatButtonModule } from '@angular/material';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule } from '@angular/material/dialog';
import { AppRoutingModule } from './app-routing.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RegisterComponent } from './register/register.component';
import { LoginformComponent } from './loginform/loginform.component';
import { AuthService } from './services/auth.service';
import { MatTabsModule } from '@angular/material/tabs';

export function RestangularConfigFactory(RestangularProvider, authService) {
  RestangularProvider.setBaseUrl('http://localhost:8000');
  RestangularProvider.addFullRequestInterceptor(
    (element, operation, path, url, headers, params) => {
      const bearerToken = authService.getBearerToken();
      return {
        headers: Object.assign({}, headers, {
          Authorization: `Bearer ${bearerToken}`
        })
      };
    }
  );
  RestangularProvider.addResponseInterceptor(
    (data, operation, what, url, response) => {
      if (operation === 'getList') {
        return data.data;
      }
      return data;
    }
  );
}

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    LoginComponent,
    RegisterComponent,
    LoginformComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    BrowserAnimationsModule,
    SimpleNotificationsModule.forRoot(),
    RestangularModule.forRoot([AuthService], RestangularConfigFactory),
    FormsModule,
    ReactiveFormsModule,
    DashboardModule,
    AppRoutingModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatCardModule,
    MatTabsModule,
    MatDialogModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
