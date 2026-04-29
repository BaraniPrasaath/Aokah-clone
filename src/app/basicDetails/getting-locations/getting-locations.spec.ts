import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GettingLocations } from './getting-locations';

describe('GettingLocations', () => {
  let component: GettingLocations;
  let fixture: ComponentFixture<GettingLocations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GettingLocations],
    }).compileComponents();

    fixture = TestBed.createComponent(GettingLocations);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
