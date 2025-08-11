import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZodAutoFormComponentComponent } from './zod-auto-form-component.component';

describe('ZodAutoFormComponentComponent', () => {
  let component: ZodAutoFormComponentComponent;
  let fixture: ComponentFixture<ZodAutoFormComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ZodAutoFormComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ZodAutoFormComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
