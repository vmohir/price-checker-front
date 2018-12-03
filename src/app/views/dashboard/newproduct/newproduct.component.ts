import { Component, OnInit, EventEmitter, Output } from '@angular/core';
import { MatDialog } from '@angular/material';
import { NewproductDialogComponent } from './new-product-dialog.component';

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
    dialogRef.afterClosed().subscribe(_data => {
      this.productChange.emit();
    });
  }
}
