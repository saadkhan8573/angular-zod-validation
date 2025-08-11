import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceFormTextAreaComponent } from './service-form-text-area.component';

describe('ServiceFormTextAreaComponent', () => {
  let component: ServiceFormTextAreaComponent;
  let fixture: ComponentFixture<ServiceFormTextAreaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceFormTextAreaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceFormTextAreaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
