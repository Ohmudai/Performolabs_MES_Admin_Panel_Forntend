// Angular import
import { Component, effect, inject, OnInit, ChangeDetectorRef, ViewEncapsulation } from '@angular/core';
import { HttpService } from './../../../../../theme/shared/service/http.service';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { TextboxComponent } from '../../../../../form_components/text-box/text.component';


// third party
import {
  AllCommunityModule,
  ModuleRegistry,
  InfiniteRowModelModule,
  ColDef,
  GridApi,
  GridReadyEvent,
  NumberEditorModule,
  PinnedRowModule,
  RowPinnedType,
  TextEditorModule,
  ValidationModule
} from 'ag-grid-community';
import { AgGridAngular } from 'ag-grid-angular';

// project import
import { getData, Person } from '../../../../../../fake-data/tableData';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { createAgGridTheme } from '../../../../../demo/table/ag-grid-table/agGridTableStyle';
import { ThemeService } from 'src/app/theme/shared/service/customs-theme.service';

ModuleRegistry.registerModules([
  AllCommunityModule,
  NumberEditorModule,
  TextEditorModule,
  PinnedRowModule,
  InfiniteRowModelModule,
  ValidationModule
]);

@Component({
  selector: 'app-fabric_grn',
  imports: [SharedModule, AgGridAngular, TextboxComponent],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class ListFabricGrnComponent implements OnInit {

  private _unsubscribeAll: Subject<any>;

  // props
  private themeService = inject(ThemeService);
  private gridApi!: GridApi;

  theme = createAgGridTheme(this.themeService.isDarkTheme());
  direction!: boolean;
  showGrid: boolean = true;

  FabPoInfo: any = {};

  // constructor
  constructor(private HttpService: HttpService, private cd: ChangeDetectorRef, private _activatedRoute: ActivatedRoute, private _router: Router) {

    this._unsubscribeAll = new Subject();

    // React to signal changes
    effect(() => {
      const isDark = this.themeService.isDarkTheme();
      const dir = this.themeService.isRtlTheme();

      this.themeDirection(dir);
      this.theme = createAgGridTheme(isDark);
    });
  }

  public themeDirection(direction: boolean) {
    this.direction = direction === true;
    // Force grid to re-render
    this.showGrid = false;
    setTimeout(() => {
      this.showGrid = true;
    });
  }

  // table data
  rowData: Person[] | null = [];


  columnDefs: any[] = [{ headerName: 'GRN NO', field: 'grn_no' }, { headerName: 'P dc no', field: 'p_dc_no' }, { headerName: 'Lot', field: 'lot_no' }, { headerName: 'No of rolls', field: 'no_of_rolls' }, { headerName: 'Total Qty', field: 'total_qty' }, { headerName: 'PO NO', field: 'po_no' }, { headerName: 'PO Dt', field: 'po_date' }, { headerName: 'Party', field: 'grn_party' }, { headerName: 'Style', field: 'style_no' }, { headerName: 'Fabric', field: 'fab_name' }, { headerName: 'Fab Type', field: 'fab_type' }, { headerName: 'Color', field: 'fab_color' }, { headerName: 'Mill', field: 'fab_mill' }, { headerName: 'Width', field: 'fab_width' }, {
    headerName: 'Qc status', cellRenderer: (params: any) => {
      return `<b>Not done </b>`;
    },
  }, {
    headerName: 'Roll update',
    cellRenderer: (params: any) => {
      return `<button class="btn btn-success btn-sm roll-update">Roll</button>`;
    },
  }, {
    headerName: 'Print',
    cellRenderer: (params: any) => {
      return `<button class="btn btn-success btn-sm print-barcode">Barcodes</button>`;
    },
  }];

  paginationPageSize = 20; // rows per page
  paginationNumberFormatter = function (params: any) {
    return '[' + params.value.toLocaleString() + ']';
  };


  defaultColDef: ColDef = {
    flex: 1,
    minWidth: 110,
    editable: true
  };

  onBtStopEditing() {
    this.gridApi.stopEditing();
  }

  onBtStartEditing(key?: string, pinned?: RowPinnedType) {
    this.gridApi.setFocusedCell(0, 'lastName', pinned);
    this.gridApi.startEditingCell({
      rowIndex: 0,
      colKey: 'lastName',
      // set to 'top', 'bottom' or undefined
      rowPinned: pinned,
      key: key
    });
  }

  onBtNextCell() {
    this.gridApi.tabToNextCell();
  }

  onBtPreviousCell() {
    this.gridApi.tabToPreviousCell();
  }

  onBtWhich() {
    const cellDefs = this.gridApi.getEditingCells();
    if (cellDefs.length > 0) {
      const cellDef = cellDefs[0];
      const colId = cellDef.colId ? cellDef.colId.toString() : 'undefined';
    } else {
    }
  }

  po_fab_id: any = '';

  onGridReady(params: GridReadyEvent) {

    this.gridApi = params.api;

    this._activatedRoute.queryParamMap.pipe(takeUntil(this._unsubscribeAll)).subscribe(params => {
      if (params.has('po_fab_id')) {
        this.po_fab_id = params.get('po_fab_id');
      }
    });

    const datasource = {
      getRows: (gridParams: any) => {

        const page = gridParams.startRow / this.paginationPageSize + 1;

        this.HttpService.postData(
          `api/fab_grn/list/?page=${page}&page_size=${this.paginationPageSize}`,
          { search: this.searchText }
        ).subscribe((res: any) => {

          gridParams.successCallback(
            res.data,
            res.rowCount
          );

        });

      }
    };

    params.api.setGridOption('datasource', datasource)

    params.api.addEventListener('cellClicked', (event: any) => {
      if (event.event.target.classList.contains('print-barcode')) {
        this._router.navigate(['/fabric/trans/fab_grn/bar'], {
          queryParams: { grn_id: event.data.id, fab_po_id: event.data.fab_po_id }
        });
      }
      else if (event.event.target.classList.contains('roll-update')) {
        this._router.navigate(['/fabric/trans/fab_grn'], {
          queryParams: { grn_id: event.data.id}
        });
      }
    });
  }

  ngOnInit() {
  }

  onPaginationChanged(event: any) {
    const currentPage = event.api.paginationGetCurrentPage() + 1;
    // this.getList(currentPage);
  }

  gridOptions = {
    rowModelType: 'infinite',
    pagination: true,
    theme: 'legacy',
    paginationPageSize: 20,
    cacheBlockSize: 20
  };

  rowCount: any = '';


  searchText: any = '';

  getFilter() {
    console.log('test');
    if (this.gridApi) {
      this.gridApi.refreshInfiniteCache();
    }

  }

}
