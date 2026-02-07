import { TestBed } from '@angular/core/testing';

import { Employeesubjectservice } from './employeesubjectservice';

describe('Employeesubjectservice', () => {
  let service: Employeesubjectservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Employeesubjectservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
