import { Component, OnInit, Inject, EventEmitter, Output } from '@angular/core';
import { ProductsService } from '@app/services/products.service';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { DialogData } from '@app/interfaces';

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
    this.productservice.addItem(url).subscribe();
  }
}
