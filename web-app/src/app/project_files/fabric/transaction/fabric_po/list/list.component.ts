// Angular import
import { Component, effect, inject, OnInit, ChangeDetectorRef, ViewEncapsulation } from '@angular/core';
import { HttpService } from './../../../../../theme/shared/service/http.service';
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
import { ActivatedRoute, Router } from '@angular/router';

ModuleRegistry.registerModules([
  AllCommunityModule,
  NumberEditorModule,
  TextEditorModule,
  PinnedRowModule,
  InfiniteRowModelModule,
  ValidationModule
]);

@Component({
  selector: 'app-fabric_po',
  imports: [SharedModule, AgGridAngular, TextboxComponent],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class ListFabricPoComponent implements OnInit {
  // props
  private themeService = inject(ThemeService);
  private gridApi!: GridApi;

  theme = createAgGridTheme(this.themeService.isDarkTheme());
  direction!: boolean;
  showGrid: boolean = true;

  // constructor
  constructor(
    private HttpService: HttpService,
    private cd: ChangeDetectorRef,
    private _router: Router
  ) {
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

  columnDefs: any[] = [
    { headerName: 'PO NO', field: 'po_no' },
    { headerName: 'PO Dt', field: 'po_date' },
    { headerName: 'Party', field: 'po_party' },
    { headerName: 'Style', field: 'style_no' },
    { headerName: 'Fabric', field: 'fab_name' },
    { headerName: 'Fab Type', field: 'fab_type' },
    { headerName: 'Color', field: 'fab_color' },
    { headerName: 'Mill', field: 'fab_mill' },
    { headerName: 'Width', field: 'fab_width' },
    { headerName: 'Qty', field: 'po_qty' },
    { headerName: 'GRN Qty', field: 'po_qty' },
    { headerName: 'GRN Bal', field: 'po_qty' },
    {
      headerName: 'Action',
      cellRenderer: (params: any) => {
        return `<button class="btn btn-success btn-sm action-btn">Grn List</button>`;
      }
    }
  ];

  paginationPageSize = 20; // rows per page
  paginationNumberFormatter = function (params: any) {
    return '[' + params.value.toLocaleString() + ']';
  };

  defaultColDef: ColDef = {
    cellEditor: false,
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

  searchText: any = '';

  onGridReady(params: GridReadyEvent) {
    this.gridApi = params.api;
    const datasource = {
      getRows: (gridParams: any) => {
        const page = gridParams.startRow / this.paginationPageSize + 1;

        this.HttpService.postData(`api/fab_po/list/?page=${page}&page_size=${this.paginationPageSize}`, {
          search: this.searchText
        }).subscribe((res: any) => {
          gridParams.successCallback(res.data, res.rowCount);
        });
      }
    };

    params.api.setGridOption('datasource', datasource);

    params.api.addEventListener('cellClicked', (event: any) => {
      if (event.event.target.classList.contains('action-btn')) {
        this._router.navigate(['/fabric/trans/fab_grn/list'], {
          queryParams: { po_fab_id: '1' }
        });
      }
    });
  }

  ngOnInit() {}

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

  getList(page: any, gridParams: any) {
    this.HttpService.postData(`api/fab_po/list/?page=${page}&page_size=${this.paginationPageSize}`, {}).subscribe((res: any) => {
      gridParams.successCallback(res.data, res.rowCount);
    });
  }

  downloadSample() {
    this.HttpService.downloadExcel('api/fab_po/sample_download/').subscribe((res: Blob) => {
      console.log(res);

      const blob = new Blob([res], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'sample_excel.xlsx';
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }

  getFilter() {
    if (this.gridApi) {
      this.gridApi.refreshInfiniteCache(); // ✅ THIS is the fix
    }
  }
}
