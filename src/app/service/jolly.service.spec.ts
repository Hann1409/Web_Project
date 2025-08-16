import { TestBed } from '@angular/core/testing';

import { JollyService } from './jolly.service';

describe('JollyService', () => {
  let service: JollyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(JollyService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
