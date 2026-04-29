import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GettingNumbers } from './getting-numbers';

describe('GettingNumbers', () => {
  let component: GettingNumbers;
  let fixture: ComponentFixture<GettingNumbers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GettingNumbers],
    }).compileComponents();

    fixture = TestBed.createComponent(GettingNumbers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
