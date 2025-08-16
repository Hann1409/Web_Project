import { TestBed } from '@angular/core/testing';

import { CupidService } from './cupid.service';

describe('CupidService', () => {
  let service: CupidService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CupidService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
