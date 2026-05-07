import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommonWebdevPage } from './common-webdev-page';

describe('CommonWebdevPage', () => {
  let component: CommonWebdevPage;
  let fixture: ComponentFixture<CommonWebdevPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonWebdevPage],
    }).compileComponents();

    fixture = TestBed.createComponent(CommonWebdevPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
