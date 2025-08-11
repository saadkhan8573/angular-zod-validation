import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceFormInputComponent } from './service-form-input.component';

describe('ServiceFormInputComponent', () => {
  let component: ServiceFormInputComponent;
  let fixture: ComponentFixture<ServiceFormInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceFormInputComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceFormInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
