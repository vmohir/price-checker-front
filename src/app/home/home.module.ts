import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './home.component';
import { MatSelectModule, MatCardModule, MatTabsModule, MatIconModule, MatDialogModule } from '@angular/material';
@NgModule({
  imports: [CommonModule],
  declarations: [HomeComponent]
})
export class HomeModule {}
