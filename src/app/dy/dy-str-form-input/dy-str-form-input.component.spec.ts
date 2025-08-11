import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DyStrFormInputComponent } from './dy-str-form-input.component';

describe('DyStrFormInputComponent', () => {
  let component: DyStrFormInputComponent;
  let fixture: ComponentFixture<DyStrFormInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DyStrFormInputComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DyStrFormInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
