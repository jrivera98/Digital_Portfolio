import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditLearningExp } from './edit-learning-exp';

describe('EditLearningExp', () => {
  let component: EditLearningExp;
  let fixture: ComponentFixture<EditLearningExp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditLearningExp],
    }).compileComponents();

    fixture = TestBed.createComponent(EditLearningExp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
