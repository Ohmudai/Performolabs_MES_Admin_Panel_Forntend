// angular import
import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';

// rxjs import
import { Observable } from 'rxjs';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { InvoiceList } from './invoice-list-type';
import { InvoiceListService } from './invoice-list.service';

@Component({
  selector: 'app-invoice-list-table',
  imports: [SharedModule],
  templateUrl: './invoice-list-table.component.html',
  styleUrl: './invoice-list-table.component.scss',
  providers: [InvoiceListService, DecimalPipe]
})
export class InvoiceListTableComponent {
  service = inject(InvoiceListService);

  // public props
  invoices$: Observable<InvoiceList[]>;
  total$: Observable<number>;

  // constructor
  constructor() {
    const service = this.service;

    this.invoices$ = service.invoices$;
    this.total$ = service.total$;
  }
}
