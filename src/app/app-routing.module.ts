import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AuthGuard } from './services/auth.guard';

const appRoutes: Routes = [
  // {
  //   path: 'home',
  //   loadChildren: 'app/views/home/home.module#HomeModule'
  // },
  {
    path: 'login',
    loadChildren: 'app/views/login/login.module#LoginModule'
  },
  {
    path: '',
    canActivate: [AuthGuard],
    loadChildren: 'app/views/dashboard/dashboard.module#DashboardModule'
  },
  {
    path: '**',
    redirectTo: '/login',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(appRoutes)],

  exports: [RouterModule]
})
export class AppRoutingModule {}
