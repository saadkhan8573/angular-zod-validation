import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceFormErrorComponent } from './service-form-error.component';

describe('ServiceFormErrorComponent', () => {
  let component: ServiceFormErrorComponent;
  let fixture: ComponentFixture<ServiceFormErrorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceFormErrorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceFormErrorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
