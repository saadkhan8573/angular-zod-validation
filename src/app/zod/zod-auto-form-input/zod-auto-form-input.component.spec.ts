import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZodAutoFormInputComponent } from './zod-auto-form-input.component';

describe('ZodAutoFormInputComponent', () => {
  let component: ZodAutoFormInputComponent;
  let fixture: ComponentFixture<ZodAutoFormInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ZodAutoFormInputComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ZodAutoFormInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
