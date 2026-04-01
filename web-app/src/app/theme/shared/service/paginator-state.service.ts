import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class PaginatorStateService {
    pageSize = 30;
    pageIndex = 0;
}
