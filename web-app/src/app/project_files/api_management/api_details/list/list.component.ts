// Angular import
import { Component, effect, inject, OnInit, ChangeDetectorRef, ViewEncapsulation } from '@angular/core';
import { HttpService } from '../../../../theme/shared/service/http.service';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { TextboxComponent } from '../../../../form_components/text-box/text.component';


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
    selector: 'app-api_details',
    imports: [SharedModule, AgGridAngular],
    templateUrl: './list.component.html',
    styleUrl: './list.component.scss',
    encapsulation: ViewEncapsulation.None
})
export class ListApiDetailsComponent implements OnInit {

    private _unsubscribeAll: Subject<any>;

    // props
    private themeService = inject(ThemeService);
    private gridApi!: GridApi;

    theme = createAgGridTheme(this.themeService.isDarkTheme());
    direction!: boolean;
    showGrid: boolean = true;

    ListFormData: any = {};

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


    columnDefs: any[] = [{ headerName: 'API Name', field: 'api_name' }, { headerName: 'Base URL', field: 'base_url' }, { headerName: 'End Point', field: 'endpoint' }, { headerName: 'HTTP Method', field: 'http_method' }, { headerName: 'Request Type', field: 'request_type' }, { headerName: 'Status', field: 'status' }, {
        headerName: 'Edit',
        cellRenderer: (params: any) => {
            return `<button class="btn btn-primary btn-sm edit_btn">Edit</button>`;
        }
    }, {
        headerName: 'Config',
        cellRenderer: (params: any) => {
            return `<button class="btn btn-success btn-sm config_btn">Param Config</button>`;
        }
    },
    {
        headerName: 'API Details',
        cellRenderer: (params: any) => {
            return `<button class="btn btn-success btn-sm api_det">API Details</button>`;
        }
    }];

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

    onGridReady(params: GridReadyEvent) {

        this.gridApi = params.api;

        this._activatedRoute.queryParamMap.pipe(takeUntil(this._unsubscribeAll)).subscribe(params => {
            console.log(params,'params');
            if (params.has('company_id') && params.has('connection_id')) {
                this.ListFormData.company_id = params.get('company_id');
                this.ListFormData.connection_id = params.get('connection_id');
                this.ListFormData.cmpname = params.get('cmpname');
                this.ListFormData.auth_det = params.get('auth_det');
                this.ListFormData.conn_name = params.get('conn_name');
            }
        });

        const datasource = {
            getRows: (gridParams: any) => {

                const page = gridParams.startRow / this.paginationPageSize + 1;

                this.HttpService.postData(
                    `api/admin/get_api_list/?page=${page}&page_size=${this.paginationPageSize}`,
                    { search: this.searchText, company_id: this.ListFormData.company_id, connection_id: this.ListFormData.connection_id }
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
                this._router.navigate(['/admin/api_mgmt/api_config'], {
                    queryParams: { id: event.data.id }
                });
            }
            else if (event.event.target.classList.contains('config_btn')) {
                this._router.navigate(['/admin/api_mgmt/param_config'], {
                    queryParams: { api_id: event.data.id, company_name: this.ListFormData.cmpname, conn_name: this.ListFormData.conn_name, api_name: event.data.api_name, company_id: this.ListFormData.company_id, connection_id: this.ListFormData.connection_id, auth_det: this.ListFormData.auth_det, id: this.ListFormData.param_ids }
                });
            }
            else if (event.event.target.classList.contains('api_det')) {
                this._router.navigate(['/admin/api_mgmt/apidet_info'], {
                    queryParams: { api_id: event.data.id, company_name: this.ListFormData.cmpname, conn_name: this.ListFormData.conn_name, api_name: event.data.api_name, company_id: this.ListFormData.company_id, connection_id: this.ListFormData.connection_id, auth_det: this.ListFormData.auth_det, http_method: event.data.http_method, base_url: event.data.base_url, endpoint: event.data.endpoint }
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
        this._router.navigate(['/admin/api_mgmt/api_config'], {
            queryParams: { company_id: this.ListFormData.company_id, connection_id: this.ListFormData.connection_id, cmpname: this.ListFormData.cmpname, auth_det: this.ListFormData.auth_det, conn_name: this.ListFormData.conn_name }
        });
    }



    goTolist() {
        this._router.navigate(['/admin/api_mgmt/connection_auth/list'], {
            queryParams: { company_id: this.ListFormData.company_id, connection_id: this.ListFormData.connection_id, cmp_name: this.ListFormData.cmpname, auth_det: this.ListFormData.auth_det, conn_name: this.ListFormData.conn_name }
        });

    }


}
