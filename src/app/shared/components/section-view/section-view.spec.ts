import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SectionView } from './section-view';

describe('SectionView', () => {
  let component: SectionView;
  let fixture: ComponentFixture<SectionView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SectionView],
    }).compileComponents();

    fixture = TestBed.createComponent(SectionView);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
