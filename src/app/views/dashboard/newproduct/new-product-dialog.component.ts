import { Component, Inject } from '@angular/core';
import { ComponentsParentComponent } from '@app/classes/components-parent.component';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { DialogData } from '@app/interfaces';
import { ProductsService } from '@app/services/products.service';

@Component({
  selector: 'app-newproduct-dialog',
  templateUrl: './new-product-dialog.component.html'
})
export class NewproductDialogComponent extends ComponentsParentComponent {
  constructor(
    public dialogRef: MatDialogRef<NewproductDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData,
    private productservice: ProductsService
  ) {
    super();
  }

  CancleClick() {
    this.dialogRef.close();
  }

  OkClick(url: string) {
    this.productservice
      .addItem(url)
      .pipe(this.reqPipe())
      .subscribe();
  }
}
