import { TestBed } from '@angular/core/testing';

import { ServiceEquipo } from './service-equipo';

describe('ServiceEquipo', () => {
  let service: ServiceEquipo;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceEquipo);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
