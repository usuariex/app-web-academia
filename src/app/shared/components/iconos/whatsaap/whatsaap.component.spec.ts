import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WhatsaapComponent } from './whatsaap.component';

describe('WhatsaapComponent', () => {
  let component: WhatsaapComponent;
  let fixture: ComponentFixture<WhatsaapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhatsaapComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WhatsaapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
