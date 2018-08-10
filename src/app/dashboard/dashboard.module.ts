import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewproductComponent } from '../newproduct/newproduct.component';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard.component';
import { ProductItemComponent } from '../product-item/product-item.component';
import { HeaderComponent } from '../header/header.component';


@NgModule({
  imports: [CommonModule, DashboardRoutingModule],
  declarations: [DashboardComponent, ProductItemComponent, NewproductComponent, HeaderComponent]
})
export class DashboardModule {}
