import { TestBed } from '@angular/core/testing';

import { Clockservice } from './clockservice';

describe('Clockservice', () => {
  let service: Clockservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Clockservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
