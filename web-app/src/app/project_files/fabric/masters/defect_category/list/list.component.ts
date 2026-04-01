
import { Component, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { MatTooltipModule } from '@angular/material/tooltip';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { HttpHeaders } from '@angular/common/http';
import { HttpService } from '../../../../../theme/shared/service/http.service';
import { Injectable, inject } from '@angular/core';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [MatCardModule, MatMenuModule, MatSortModule, MatButtonModule,  MatIconModule, FormsModule, RouterLink, MatTableModule, MatPaginatorModule, MatTooltipModule],
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})

export class ListDefectCategoryComponent {


  private _unsubscribeAll: Subject<void> = new Subject<void>(); 
  groupData: any[] = [];
  searchQuery: string = '';

  displayedColumns: string[] = ['id', 'name', 'status', 'edit'];

  dataSource: any = [];
  @ViewChild(MatPaginator, { static: true }) paginator: any = MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: any = MatSort;

  constructor(private httpService: HttpService) {

    this.httpService
    .postData('api/defect-category/list', {})
    .subscribe((res:any)=>{

      this.groupData = res.data;
      this.dataSource = new MatTableDataSource(this.groupData);

      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;

    });
  }


  menuRights: any = {};


  applyAllFilters() {
    this.dataSource.filter = this.searchQuery.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }


}
