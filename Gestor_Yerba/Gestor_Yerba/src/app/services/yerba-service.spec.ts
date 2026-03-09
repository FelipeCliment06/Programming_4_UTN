import { TestBed } from '@angular/core/testing';

import { YerbaService } from './yerba-service';

describe('YerbaService', () => {
  let service: YerbaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(YerbaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
