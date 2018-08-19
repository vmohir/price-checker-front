import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { NewproductComponent } from '../newproduct/newproduct.component';
import { DashboardComponent } from './dashboard.component';
import { AuthguardService } from '../services/authguard.service';

const routes: Routes = [
  //  { path: 'newproduct',
  //  component: NewproductComponent
  // },
  {
    path: 'dashboard',
    component: DashboardComponent,
//    canActivate: [AuthguardService]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule {}
