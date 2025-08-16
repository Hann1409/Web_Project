import { TestBed } from '@angular/core/testing';

import { BreezyService } from './breezy.service';

describe('BreezyService', () => {
  let service: BreezyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BreezyService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
