import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { HttpService } from './../../../../../theme/shared/service/http.service';

@Component({
    selector: 'app-list-color',
    standalone: true,
    imports: [SharedModule],
    templateUrl: './list.component.html',
    styleUrls: ['./list.component.scss']
})
export class ListColorComponent implements OnInit {

    colorList: any[] = [];
    isLoading: boolean = false;

    constructor(private router: Router, private HttpService: HttpService, private cd: ChangeDetectorRef) { }

    ngOnInit() {
        this.loadColors();
    }

    loadColors() {
        this.isLoading = true;
        this.HttpService.getData('api/color/').subscribe(
            (response: any) => {
                this.isLoading = false;
                if (response.status && response.result) {
                    this.colorList = response.result.map((color: any) => ({
                        id: color.id,
                        color_name: color.name,
                        status: color.status ? 'Enabled' : 'Disabled',
                        status_bool: color.status
                    }));
                } else {
                    console.error('Failed to load colors:', response.message);
                    this.colorList = [];
                }
                this.cd.detectChanges();
            },
            (error: any) => {
                this.isLoading = false;
                console.error('Error loading colors:', error);
                this.colorList = [];
                this.cd.detectChanges();
            }
        );
    }

    goToAdd() {
        this.router.navigate(['/com_md/masters/color/add']);
    }

    editColor(color: any) {
        // TODO: Navigate to edit page with color ID
    }
}
