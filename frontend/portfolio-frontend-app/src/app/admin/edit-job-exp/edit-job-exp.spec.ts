import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditJobExp } from './edit-job-exp';

describe('EditJobExp', () => {
  let component: EditJobExp;
  let fixture: ComponentFixture<EditJobExp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditJobExp],
    }).compileComponents();

    fixture = TestBed.createComponent(EditJobExp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
