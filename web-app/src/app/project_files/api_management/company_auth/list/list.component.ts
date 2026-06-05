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
    selector: 'app-company_auth',
    imports: [SharedModule, AgGridAngular, TextboxComponent],
    templateUrl: './list.component.html',
    styleUrl: './list.component.scss',
    encapsulation: ViewEncapsulation.None
})
export class ListCompanyAuthComponent implements OnInit {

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


    columnDefs: any[] = [{ headerName: 'S No', valueGetter: (params: any) => { return params.node.rowIndex + 1; }, width: 100 }, { headerName: 'Name', field: 'name' }, { headerName: 'Company Type', field: 'company_type' }, {
        headerName: 'Auth Config',
        cellRenderer: (params: any) => {
            return `<button class="btn btn-primary btn-sm config_btn">Config</button>`;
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

        const datasource = {
            getRows: (gridParams: any) => {

                const page = gridParams.startRow / this.paginationPageSize + 1;

                this.HttpService.postData(
                    `api/admin/getActiveCompanyList/?page=${page}&page_size=${this.paginationPageSize}`,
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

            if (event.event.target.classList.contains('config_btn')) {
                this._router.navigate(['/admin/api_mgmt/connection_auth/list'], {
                    queryParams: { company_id: event.data.id,cmp_name:event.data.name }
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



}
