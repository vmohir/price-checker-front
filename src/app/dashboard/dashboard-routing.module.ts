import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { NewproductComponent } from '../newproduct/newproduct.component';
import { DashboardComponent } from './dashboard.component';

const routes: Routes = [
  //  { path: 'newproduct',
  //  component: NewproductComponent
  // },
  {
    path: 'dashboard2',
    component: DashboardComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule {}
