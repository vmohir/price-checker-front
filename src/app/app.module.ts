import { NgModule, Injector } from '@angular/core';
import { HttpClientModule } from '@angular/common/http/';
import { SimpleNotificationsModule } from 'angular2-notifications';
import { AppComponent } from './app.component';
import { RestangularModule, Restangular } from 'ngx-restangular';
import { AppRoutingModule } from './app-routing.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AuthService } from './services/auth.service';
import {
  RestangularConfigFactory,
  RESTANGULAR_AUTH,
  RestangularAuthFactory,
  RESTANGULAR_OAUTH,
  RestangularOAuthFactory
} from './restangular.config';
import { BrowserModule } from '@angular/platform-browser';
import { setAppInjector } from './app-injector';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    HttpClientModule,
    BrowserAnimationsModule,
    SimpleNotificationsModule.forRoot(),
    RestangularModule.forRoot([AuthService], RestangularConfigFactory),
    AppRoutingModule
  ],
  providers: [
    {
      provide: RESTANGULAR_OAUTH,
      useFactory: RestangularOAuthFactory,
      deps: [Restangular]
    },
    {
      provide: RESTANGULAR_AUTH,
      useFactory: RestangularAuthFactory,
      deps: [Restangular, AuthService]
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {
  constructor(injector: Injector) {
    setAppInjector(injector);
  }
}
