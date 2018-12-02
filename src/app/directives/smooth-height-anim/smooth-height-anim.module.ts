import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SmoothHeightAnimDirective } from './smooth-height-anim.directive';

@NgModule({
  imports: [CommonModule],
  declarations: [SmoothHeightAnimDirective],
  exports: [SmoothHeightAnimDirective]
})
export class SmoothHeightAnimModule {}
