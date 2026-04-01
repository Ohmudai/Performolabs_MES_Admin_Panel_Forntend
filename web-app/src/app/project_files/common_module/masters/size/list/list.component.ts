import { Component, OnInit, ChangeDetectorRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { HttpService } from './../../../../../theme/shared/service/http.service';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
@Component({
  selector: 'app-list-size',
  standalone: true,
  imports: [SharedModule, MatSortModule, MatTableModule, MatPaginatorModule],
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListSizeComponent implements OnInit {

  companyList: any[] = [];
  isLoading: boolean = false;



  displayedColumns: string[] = ['id', 'name', 'responsible_name', 'type', 'status', 'edit'];
  dataSource: any = [];
  @ViewChild(MatPaginator, { static: true }) paginator: any = MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: any = MatSort;

  sizeData: any = [];

  constructor(
    private HttpService: HttpService,
    private router: Router
  ) {
    this.HttpService.postData('api/size/list/', {}).subscribe((res: any) => {
      this.sizeData = res.data;
      this.dataSource = new MatTableDataSource(this.sizeData);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  ngOnInit() {
  }


  goToAdd() {
    this.router.navigate(['/com_md/masters/company']);
  }

}

