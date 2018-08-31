import { Component, OnInit, Inject } from '@angular/core';
import { ProductsService } from '../services/products.service';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';

export interface DialogData {
  url: string;
}
@Component({
  selector: 'app-newproduct',
  templateUrl: './newproduct.component.html',
  styleUrls: ['./newproduct.component.scss']
})
export class NewproductComponent implements OnInit {
  constructor(public dialog: MatDialog) {}
  url: string;
  ngOnInit() {}

  openNewproduct(): void {
    const dialogRef = this.dialog.open(NewproductDialogComponent, {
      width: '700px',
      data: { url: this.url }
    });
  }
}

@Component({
  selector: 'app-newproduct-dialog',
  templateUrl: './newproductdialog.component.html'
})
export class NewproductDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<NewproductDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData,
    private productservice: ProductsService
  ) {}

  CancleClick(): void {
    this.dialogRef.close();
  }

  OkClick(url: string): void {
    this.productservice.addItem(url).subscribe(value => {
      console.log(value);
    });
  }
}
