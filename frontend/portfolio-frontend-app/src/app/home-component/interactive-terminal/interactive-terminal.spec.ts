import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InteractiveTerminal } from './interactive-terminal';

describe('InteractiveTerminal', () => {
  let component: InteractiveTerminal;
  let fixture: ComponentFixture<InteractiveTerminal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InteractiveTerminal],
    }).compileComponents();

    fixture = TestBed.createComponent(InteractiveTerminal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
