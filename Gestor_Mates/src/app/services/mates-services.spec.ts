import { TestBed } from '@angular/core/testing';

import { MatesServices } from './mates-services';

describe('MatesServices', () => {
  let service: MatesServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MatesServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
