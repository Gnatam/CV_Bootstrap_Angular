import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DarkZone } from './dark-zone';

describe('DarkZone', () => {
  let component: DarkZone;
  let fixture: ComponentFixture<DarkZone>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DarkZone]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DarkZone);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
