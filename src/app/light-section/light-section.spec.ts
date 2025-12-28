import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LightSection } from './light-section';

describe('LightSection', () => {
  let component: LightSection;
  let fixture: ComponentFixture<LightSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LightSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LightSection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
