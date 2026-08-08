import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuvicharComponent } from './suvichar';

describe('Suvichar', () => {
  let component: SuvicharComponent;
  let fixture: ComponentFixture<SuvicharComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuvicharComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SuvicharComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
