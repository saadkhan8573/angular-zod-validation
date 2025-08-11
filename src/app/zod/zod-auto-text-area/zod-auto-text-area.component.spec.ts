import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZodAutoTextAreaComponent } from './zod-auto-text-area.component';

describe('ZodAutoTextAreaComponent', () => {
  let component: ZodAutoTextAreaComponent;
  let fixture: ComponentFixture<ZodAutoTextAreaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ZodAutoTextAreaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ZodAutoTextAreaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
