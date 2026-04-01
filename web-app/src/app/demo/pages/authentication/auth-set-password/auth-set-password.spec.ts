import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthSetPassword } from './auth-set-password';

describe('AuthSetPassword', () => {
  let component: AuthSetPassword;
  let fixture: ComponentFixture<AuthSetPassword>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthSetPassword]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AuthSetPassword);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
