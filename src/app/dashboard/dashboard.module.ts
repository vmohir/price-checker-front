import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewproductComponent } from '../newproduct/newproduct.component';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard.component';
import { ProductItemComponent } from '../product-item/product-item.component';
import { HeaderComponent } from '../header/header.component';
import { NewproductDialogComponent } from '../newproduct/newproduct.component';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule } from '@angular/material/dialog';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatMenuModule } from '@angular/material/menu';

@NgModule({
  imports: [
    CommonModule,
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    DashboardRoutingModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatCardModule,
    MatDialogModule,
    MatMenuModule
  ],
  declarations: [
    DashboardComponent,
    ProductItemComponent,
    NewproductComponent,
    NewproductDialogComponent,
    HeaderComponent
  ],
  entryComponents: [NewproductDialogComponent]
})
export class DashboardModule {}
