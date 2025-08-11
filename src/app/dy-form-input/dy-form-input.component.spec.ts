import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DyFormInputComponent } from './dy-form-input.component';

describe('DyFormInputComponent', () => {
  let component: DyFormInputComponent;
  let fixture: ComponentFixture<DyFormInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DyFormInputComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DyFormInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
