import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JobExp } from './job-exp';

describe('JobExp', () => {
  let component: JobExp;
  let fixture: ComponentFixture<JobExp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JobExp],
    }).compileComponents();

    fixture = TestBed.createComponent(JobExp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
