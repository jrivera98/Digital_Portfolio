import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditProject } from './add-edit-project';

describe('AddEditProject', () => {
  let component: AddEditProject;
  let fixture: ComponentFixture<AddEditProject>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditProject],
    }).compileComponents();

    fixture = TestBed.createComponent(AddEditProject);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
