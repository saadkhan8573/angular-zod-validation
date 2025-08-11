import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DyStrFormComponentComponent } from './dy-str-form-component.component';

describe('DyStrFormComponentComponent', () => {
  let component: DyStrFormComponentComponent;
  let fixture: ComponentFixture<DyStrFormComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DyStrFormComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DyStrFormComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
