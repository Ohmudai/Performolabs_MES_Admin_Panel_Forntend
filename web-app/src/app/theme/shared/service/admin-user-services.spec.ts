import { TestBed } from '@angular/core/testing';

import { AdminUserServices } from './admin-user-services';

describe('AdminUserServices', () => {
  let service: AdminUserServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdminUserServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
