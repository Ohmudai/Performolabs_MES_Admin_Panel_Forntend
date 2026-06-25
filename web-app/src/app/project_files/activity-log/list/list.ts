import { Component, OnInit, ChangeDetectorRef, DestroyRef, ViewChild } from '@angular/core';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { UserActivityLogService, ActivityLog } from 'src/app/theme/shared/service/user-activity-log-service';
import { ToastrService } from 'ngx-toastr';
import {  map, debounceTime, distinctUntilChanged, finalize } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { Subject } from 'rxjs';


@Component({
  selector: 'app-list',
  imports: [SharedModule, MatPaginatorModule],
  templateUrl: './list.html',
  styleUrl: './list.scss'
})
export class ActivityLogList implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  isLoading: boolean = false;
  activityLog: ActivityLog[] = [];
  selectedCompanySubscription: any = [];
  searchText: string = '';
  filteredActivityLog: ActivityLog[] = [];
  paginatedActivityLog: any[] = [];
  pageIndex = 0;
  pageSize = 10;
  length = 0;
  private searchSubject = new Subject<string>();

  constructor(
    private cd: ChangeDetectorRef,
    private activityLogService:UserActivityLogService,
    private toastr: ToastrService,
    private destroyRef: DestroyRef
  ) {}

  ngOnInit() {
    this.searchSubject.pipe(debounceTime(500), distinctUntilChanged()).subscribe(() => {
      this.filterData();
    });
    this.isLoading = true;
    this.activityLogApi ()
    
   
  }
  activityLogApi (){
    this.isLoading=true
     this.activityLogService
      .getActivityLogs()
      .pipe(map((data: any) => data ?? []), takeUntilDestroyed(this.destroyRef), finalize(()=>{
        this.isLoading=false
        this.cd.detectChanges()
      }))
      .subscribe({
        next: (activityLogData) => {
          this.activityLog= activityLogData;
          this.filteredActivityLog = activityLogData;
          this.pageIndex = 0;
          this.updatePaginatedActivityLog();
        },
        error: (err) => {
          this.toastr.error(err?.error?.error || 'Unable to fetch Activity Log data');
        }
      });
  }
  onSearchChange() {
    this.searchSubject.next(this.searchText);
  }

  updatePaginatedActivityLog() {
    let dataToPaginate = this.filteredActivityLog;

    this.length = dataToPaginate.length;

    const startIndex = this.pageIndex * this.pageSize;
    const endIndex = startIndex + this.pageSize;

    this.paginatedActivityLog = dataToPaginate.slice(startIndex, endIndex);

    this.cd.detectChanges();
  }
  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;

    this.updatePaginatedActivityLog();
  }

  

  filterData() {
    const search = this.searchText.toLowerCase().trim();

    const searchableFields = [
      'module', 'full_name','role','action','email'
    ];

    if (!search) {
      this.filteredActivityLog = this.activityLog;
    } else {
      this.filteredActivityLog = this.activityLog.filter((log) =>
        this.containsSearchableField(log, search, searchableFields)
      );
      
    }

    this.pageIndex = 0;

    if (this.paginator) {
      this.paginator.firstPage();
    }

    this.updatePaginatedActivityLog();
  }

  containsSearchableField(obj: any, search: string, fields: string[]): boolean {
    return fields.some((field) => {
      const value = field.split('.').reduce((acc, key) => acc?.[key], obj);

      return String(value ?? '')
        .toLowerCase()
        .includes(search);
    });
  }

   getDaysRemaining(endDate: string): number {
  if (!endDate) return 0;

  const today = new Date();
  const expiryDate = new Date(endDate);

  
  today.setHours(0, 0, 0, 0);
  expiryDate.setHours(0, 0, 0, 0);

  const diffTime = expiryDate.getTime() - today.getTime();

  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}
 
}