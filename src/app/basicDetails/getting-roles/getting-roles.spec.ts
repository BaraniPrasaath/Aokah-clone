import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GettingRoles } from './getting-roles';

describe('GettingRoles', () => {
  let component: GettingRoles;
  let fixture: ComponentFixture<GettingRoles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GettingRoles],
    }).compileComponents();

    fixture = TestBed.createComponent(GettingRoles);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
