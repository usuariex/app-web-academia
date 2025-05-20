import { ComponentFixture, TestBed } from '@angular/core/testing';

import { buttonRedirectComponent } from './button-redirect.component';

describe('buttonRedirectComponent', () => {
  let component: buttonRedirectComponent;
  let fixture: ComponentFixture<buttonRedirectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [buttonRedirectComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(buttonRedirectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
