// Angular import
import { Component, effect, inject, OnInit, ChangeDetectorRef, ViewEncapsulation } from '@angular/core';
import { HttpService } from '../../../../theme/shared/service/http.service';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { TextboxComponent } from '.././../../../form_components/text-box/text.component';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';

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
    selector: 'app-connection_auth',
    imports: [SharedModule, AgGridAngular, TextboxComponent, MatIconModule],
    templateUrl: './list.component.html',
    styleUrl: './list.component.scss',
    encapsulation: ViewEncapsulation.None
})
export class ListConnectionAuthComponent implements OnInit {

    private _unsubscribeAll: Subject<any>;

    // props
    private themeService = inject(ThemeService);
    private gridApi!: GridApi;

    theme = createAgGridTheme(this.themeService.isDarkTheme());
    direction!: boolean;
    showGrid: boolean = true;
    FabPoInfo: any = {};
    cmpname = ''

    // constructor
    constructor(private HttpService: HttpService, private cd: ChangeDetectorRef, private _activatedRoute: ActivatedRoute, private _router: Router, private snackBar: MatSnackBar,
    ) {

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


    columnDefs: any[] = [{ headerName: 'S No', field: 's_no' }, { headerName: 'Name', field: 'name' }, { headerName: 'Type', field: 'auth_type' }, {
        headerName: 'Auth Credentials',
        cellRenderer: (params: any) => {

            console.log(params.data);

            return params.data?.auth_det !== 'no_auth'
                ? `<button class="btn btn-primary btn-sm auth_btn">Auth Details</button>`
                : '';
        }
    }, {
        headerName: 'Api',
        cellRenderer: (params: any) => {
            return `<button class="btn btn-secondary btn-sm api_btn">API config</button>`
        }
    }, {
        headerName: 'Delete',
        cellRenderer: () => {
            return `
            <button class="delete_btn" style="border:none;background:none;cursor:pointer;">
                <span class="material-icons delete-icon" style="color:red;">delete</span>
            </button>
        `;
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

    company_id: any = '';
    cmp_name: any = '';

    onGridReady(params: GridReadyEvent) {

        this.gridApi = params.api;

        this._activatedRoute.queryParamMap.pipe(takeUntil(this._unsubscribeAll)).subscribe(params => {
            console.log(params,'params');
            if (params.has('company_id') && params.has('cmp_name')) {
                this.company_id = params.get('company_id');
                this.cmp_name = params.get('cmp_name');
                console.log(this.cmp_name, 'cmp_name');
            }
        });

        const datasource = {
            getRows: (gridParams: any) => {

                const page = gridParams.startRow / this.paginationPageSize + 1;

                this.HttpService.postData(
                    `api/admin/getCompanyConnList/?page=${page}&page_size=${this.paginationPageSize}`,
                    { search: this.searchText, company_id: this.company_id }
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
            if (event.event.target.classList.contains('delete-icon')) {
                const rowData = event.data;

                this.deleteConnection(rowData.id);
            }
            if (event.event.target.classList.contains('auth_btn')) {
                this._router.navigate(['/admin/api_mgmt/auth_details'], {
                    queryParams: { company_id: this.company_id, cmpname: this.cmp_name, id: event.data.id, connection_id: event.data.id, auth_det: event.data.auth_det, conn_name: event.data.name }
                });
            }
            else if (event.event.target.classList.contains('api_btn')) {
                this._router.navigate(['/admin/api_mgmt/api_config/list'], {
                    queryParams: { company_id: this.company_id, cmpname: this.cmp_name, connection_id: event.data.id, auth_det: event.data.auth_det, conn_name: event.data.name }
                });
            }

        });
    }

    deleteConnection(id: number) {

        if (!confirm('Are you sure you want to delete this record?')) {
            return;
        }

        this.HttpService.postData(
            `api/admin/DeleteConnection/${id}/`,
            {}
        ).subscribe({
            next: (res: any) => {

                this.snackBar.open(
                    'Record deleted successfully',
                    'Close',
                    { duration: 2000 }
                );

                this.gridApi.refreshInfiniteCache();
            },
            error: (err) => {

                console.error(err);

                this.snackBar.open(
                    'Failed to delete record',
                    'Close',
                    { duration: 2000 }
                );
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
        this._router.navigate(['/admin/api_mgmt/connection_auth'], {
            queryParams: { company_id: this.company_id, cmp_name: this.cmp_name }
        });
    }

    goTocmpList() {
        this._router.navigate(['/admin/api_mgmt/company_auth/list'], {
        });
    }


}
