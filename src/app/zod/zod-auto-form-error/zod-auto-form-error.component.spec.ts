import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZodAutoFormErrorComponent } from './zod-auto-form-error.component';

describe('ZodAutoFormErrorComponent', () => {
  let component: ZodAutoFormErrorComponent;
  let fixture: ComponentFixture<ZodAutoFormErrorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ZodAutoFormErrorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ZodAutoFormErrorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
