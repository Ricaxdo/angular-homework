import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JsPage } from './js-page';

describe('JsPage', () => {
  let component: JsPage;
  let fixture: ComponentFixture<JsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JsPage],
    }).compileComponents();

    fixture = TestBed.createComponent(JsPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
