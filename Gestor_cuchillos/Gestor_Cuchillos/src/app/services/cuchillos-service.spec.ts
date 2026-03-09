import { TestBed } from '@angular/core/testing';

import { CuchillosService } from './cuchillos-service';

describe('CuchillosService', () => {
  let service: CuchillosService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CuchillosService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
