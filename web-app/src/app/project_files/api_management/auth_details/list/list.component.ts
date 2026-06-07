// Angular import
import { Component, effect, inject, OnInit, ChangeDetectorRef, ViewEncapsulation } from '@angular/core';
import { HttpService } from '../../../../theme/shared/service/http.service';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { TextboxComponent } from '.././../../../form_components/text-box/text.component';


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
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { createAgGridTheme } from '../../../../demo/table/ag-grid-table/agGridTableStyle';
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
    selector: 'app-auth_details',
    imports: [SharedModule, AgGridAngular, TextboxComponent],
    templateUrl: './list.component.html',
    styleUrl: './list.component.scss',
    encapsulation: ViewEncapsulation.None
})
export class ListAuthDetailsComponent implements OnInit {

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
    rowData: [] | null = [];
    cmp_name = ''

    columnDefs: any[] = [{ headerName: 'S No', field: 's_no' }, { headerName: 'Name', field: 'name' }, { headerName: 'Auth Type', field: 'auth_type' },
    {
        headerName: 'Edit',
        cellRenderer: (params: any) => {
            return `<button class="btn btn-primary btn-sm edit_btn">Credentials</button>`;
        }
    }
    ];

    paginationPageSize = 20; // rows per page
    paginationNumberFormatter = function (params: any) {
        return '[' + params.value.toLocaleString() + ']';
    };


    defaultColDef: ColDef = {
        flex: 1,
        minWidth: 110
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

    company_id: any = '';
    connection_id: any = '';
    cmpname: any = '';
    auth_det: any = '';
    conn_name: any = '';

    onGridReady(params: GridReadyEvent) {

        this.gridApi = params.api;

        this._activatedRoute.queryParamMap.pipe(takeUntil(this._unsubscribeAll)).subscribe(params => {
            if (params.has('company_id') && params.has('connection_id')) {
                this.company_id = params.get('company_id');
                this.connection_id = params.get('connection_id');
                this.auth_det = params.get('auth_det');
                this.cmpname = params.get('cmpname');
                this.conn_name = params.get('conn_name');
            }
        });

        const datasource = {
            getRows: (gridParams: any) => {

                const page = gridParams.startRow / this.paginationPageSize + 1;

                this.HttpService.postData(
                    `api/admin/getAuthApiDet/?page=${page}&page_size=${this.paginationPageSize}`,
                    { search: this.searchText, company_id: this.company_id, connection_id: this.connection_id }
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
            if (event.event.target.classList.contains('edit_btn')) {
                this._router.navigate(['/admin/api_mgmt/auth_details'], {
                    queryParams: { id: event.data.id, company_id: this.company_id, cmp_name: this.cmpname, conn_name: event.data.name }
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
        paginationPageSize: 20,
        cacheBlockSize: 20
    };

    rowCount: any = '';


    searchText: any = '';

    getFilter() {
        if (this.gridApi) {
            this.gridApi.refreshInfiniteCache();
        }

    }

    goToAdd() {
        this._router.navigate(['/admin/api_mgmt/auth_details'], {
            queryParams: { company_id: this.company_id, connection_id: this.connection_id, auth_det: this.auth_det, cmpname: this.cmpname, conn_name: this.conn_name }
        });
    }

    goTocmpList() {
        this._router.navigate(['/admin/api_mgmt/connection_auth/list'], {
            queryParams: { company_id: this.company_id, cmp_name: this.cmpname }
        });
    }



}
