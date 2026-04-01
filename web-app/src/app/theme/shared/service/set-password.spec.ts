import { TestBed } from '@angular/core/testing';

import { SetPassword } from './set-password';

describe('SetPassword', () => {
  let service: SetPassword;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SetPassword);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
