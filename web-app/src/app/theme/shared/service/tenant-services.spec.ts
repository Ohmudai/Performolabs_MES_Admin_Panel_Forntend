import { TestBed } from '@angular/core/testing';

import { TenantServices } from './tenant-services';

describe('TenantServices', () => {
  let service: TenantServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TenantServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
