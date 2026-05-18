import { TestBed } from '@angular/core/testing';

import { TermsAndConditionsServices } from './terms-and-conditions-services';

describe('TermsAndConditionsServices', () => {
  let service: TermsAndConditionsServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TermsAndConditionsServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
