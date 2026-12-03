import { TestBed } from '@angular/core/testing';

import { Cartlist } from './cartlist';

describe('Cartlist', () => {
  let service: Cartlist;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Cartlist);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
