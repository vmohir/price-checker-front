import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewproductComponent } from './newproduct/newproduct.component';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard.component';
import { ProductItemComponent } from './product-item/product-item.component';
import { HeaderComponent } from './header/header.component';
import { NewproductDialogComponent } from './newproduct/new-product-dialog.component';
import { FormsModule } from '@angular/forms';
import {
  MatButtonModule,
  MatFormFieldModule,
  MatInputModule,
  MatIconModule,
  MatSelectModule,
  MatCardModule,
  MatDialogModule,
  MatMenuModule
} from '@angular/material';
import { ProductListComponent } from './product-list/product-list.component';
import { FooterComponent } from './footer/footer.component';
import { TranslateModule } from '@ngx-translate/core';
import { LoaderModule } from '@app/directives/loader/loader.module';
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DashboardRoutingModule,
    MatInputModule,
    TranslateModule,
    MatFormFieldModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatCardModule,
    MatDialogModule,
    MatMenuModule,
    LoaderModule
  ],
  declarations: [
    DashboardComponent,
    ProductItemComponent,
    NewproductComponent,
    NewproductDialogComponent,
    HeaderComponent,
    ProductListComponent,
    FooterComponent
  ],
  entryComponents: [NewproductDialogComponent]
})
export class DashboardModule {}
