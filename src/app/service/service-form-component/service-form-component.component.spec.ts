import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceFormComponentComponent } from './service-form-component.component';

describe('ServiceFormComponentComponent', () => {
  let component: ServiceFormComponentComponent;
  let fixture: ComponentFixture<ServiceFormComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceFormComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceFormComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
