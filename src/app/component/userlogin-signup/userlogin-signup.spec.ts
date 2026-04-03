import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserloginSignup } from './userlogin-signup';

describe('UserloginSignup', () => {
  let component: UserloginSignup;
  let fixture: ComponentFixture<UserloginSignup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserloginSignup]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserloginSignup);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
