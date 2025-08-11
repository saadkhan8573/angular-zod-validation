import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StLearningComponent } from './st-learning.component';

describe('StLearningComponent', () => {
  let component: StLearningComponent;
  let fixture: ComponentFixture<StLearningComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StLearningComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StLearningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
