import { TestBed } from '@angular/core/testing';

import { JourFeriersService } from './jour-feriers.service';

describe('JourFeriersService', () => {
  let service: JourFeriersService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(JourFeriersService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
