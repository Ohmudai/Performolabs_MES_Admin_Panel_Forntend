import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { HttpService } from './../../../../../theme/shared/service/http.service';

@Component({
  selector: 'app-list-company',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListCompanyComponent implements OnInit {

  companyList: any[] = [];
  isLoading: boolean = false;

  // Pagination properties
  currentPage: number = 1;
  pageSize: number = 10;
  totalRecords: number = 0;
  totalPages: number = 0;
  pagesArray: number[] = [];

  constructor(
    private router: Router,
    private HttpService: HttpService,
    private cd: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.loadCompanies(this.currentPage);
  }

  // Navigate to Add Company page
  goToAdd() {
    this.router.navigate(['/com_md/masters/company']);
  }

  // Edit Company
  editCompany(company: any) {
    this.router.navigate(['/com_md/masters/company/edit', company.id]);
  }

  // Load companies with pagination
  loadCompanies(page: number) {
    this.currentPage = page;
    this.isLoading = true;

    this.HttpService.getData(`api/company/?page=${page}&page_size=${this.pageSize}`).subscribe(
      (response: any) => {
        this.isLoading = false;
        if (response.status && response.result) {
          this.companyList = response.result.map((company: any) => ({
            id: company.id,
            company_name: company.name,
            address1: company.address1,
            address2: company.address2,
            city: company.city,
            state: company.state,
            country: company.country,
            gst_in: company.gst_in,
            pan_no: company.pan_no,
            status: company.status ? 'Enabled' : 'Disabled'
          }));

          // Setup pagination
          this.totalRecords = response.totalRecords || this.companyList.length;
          this.totalPages = Math.ceil(this.totalRecords / this.pageSize);
          this.pagesArray = Array(this.totalPages).fill(0).map((x, i) => i + 1);
        } else {
          this.companyList = [];
          this.totalRecords = 0;
          this.totalPages = 0;
          this.pagesArray = [];
        }
        this.cd.detectChanges();
      },
      (error: any) => {
        this.isLoading = false;
        this.companyList = [];
        console.error('Error loading companies:', error);
        this.cd.detectChanges();
      }
    );
  }

  // Go to a specific page
  goToPage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.loadCompanies(page);
  }
}