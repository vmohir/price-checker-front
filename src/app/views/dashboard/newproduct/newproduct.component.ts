import { Component, OnInit, Inject, EventEmitter, Output } from '@angular/core';
import { ProductsService } from '@app/services/products.service';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { DialogData } from '@app/interfaces';
import { ComponentsParentComponent } from '@app/classes/components-parent.component';

@Component({
  selector: 'app-newproduct',
  templateUrl: './newproduct.component.html',
  styleUrls: ['./newproduct.component.scss']
})
export class NewproductComponent implements OnInit {
  constructor(public dialog: MatDialog) {}
  url: string;
  @Output() productChange = new EventEmitter<any>();
  ngOnInit() {}

  openNewproduct(): void {
    const dialogRef = this.dialog.open(NewproductDialogComponent, {
      width: '700px',
      data: { url: this.url }
    });
    dialogRef.afterClosed().subscribe(data => {
      this.productChange.emit();
    });
  }
}

@Component({
  selector: 'app-newproduct-dialog',
  templateUrl: './newproductdialog.component.html'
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
