import { TestBed } from '@angular/core/testing';

import { Suvichar } from './suvichar';

describe('Suvichar', () => {
  let service: Suvichar;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Suvichar);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
