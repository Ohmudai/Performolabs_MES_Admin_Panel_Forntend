/* https://github.com/lindell/JsBarcode/wiki */

import { Component, AfterViewInit, ViewChildren, QueryList, ElementRef } from '@angular/core';
import { NgFor } from '@angular/common';
import JsBarcode /* , { Options as jsBarcodeOptions } */ from 'jsbarcode';

import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { HttpService } from '../../../../../theme/shared/service/http.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'barcode_gen',
  templateUrl: './barcode_gen.component.html',
  styleUrls: ['./barcode_gen.component.scss'],
  standalone: true,
  imports: [NgFor]
})
export class BarcodeComponent implements AfterViewInit {

  @ViewChildren('barcode') barcodes!: QueryList<ElementRef>;

  private _unsubscribeAll: Subject<any>;

  grn_id: any = '';

  constructor(private _activatedRoute: ActivatedRoute, private HttpService: HttpService, private _router: Router, private cdr: ChangeDetectorRef) {

    this._unsubscribeAll = new Subject();

    this._activatedRoute.queryParamMap.pipe(takeUntil(this._unsubscribeAll)).subscribe(params => {
      if ( params.has('grn_id')) {
        this.grn_id = params.get('grn_id');
        this.HttpService.getData('api/get_grn_rolls/' + params.get('grn_id') + '/',).subscribe((response: any) => {
          this.rolls = response.data;
          setTimeout(() => {
            this.cdr.detectChanges();
            this.generateAllBarcodes();
          });
        });

      }

    });
  }
  printPage() {

    const content = document.getElementById('barcodeSection')?.innerHTML;

    const win = window.open('', '', 'width=900,height=650');

    win?.document.write(`
    <html>
      <head>
        <title>Print</title>
        <style>
          body { margin: 0; }
          .label {
            border: 1px solid #000;
            text-align: center;
            padding: 5px;
          }
          .page {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 10px;
          }
        </style>
      </head>
      <body>
        ${content}
      </body>
    </html>
  `);

    win?.document.close();
    win?.print();
  }


  rolls: any = [];

  ngAfterViewInit(): void {
    // Run when view initially loads
    this.generateAllBarcodes();

    // 🔥 Run again when DOM updates (after API data)
    this.barcodes.changes
      .pipe(takeUntil(this._unsubscribeAll))
      .subscribe(() => {
        this.generateAllBarcodes();
      });
  }

  generateAllBarcodes() {
    this.barcodes.forEach((barcodeEl, index) => {
      const value = this.rolls[index].id;
      console.log(value);

      JsBarcode(barcodeEl.nativeElement, value, {
        format: 'CODE128',
        width: 2,
        height: 40,
        displayValue: false
      });
    });
  }

  goToList() {
    this._router.navigate(['/fabric/trans/fab_grn/list']);
  }
}
