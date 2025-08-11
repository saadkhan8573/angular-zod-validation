import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DyFormComponentComponent } from './dy-form-component.component';

describe('DyFormComponentComponent', () => {
  let component: DyFormComponentComponent;
  let fixture: ComponentFixture<DyFormComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DyFormComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DyFormComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
