/* tslint:disable:no-unused-variable */

import { TestBed, waitForAsync, inject } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { UpdateAlertService } from './update-alert.service';

describe('Service: UpdateAlert', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [UpdateAlertService, provideHttpClient(), provideHttpClientTesting()]
    });
  });

  it('should ...', inject([UpdateAlertService], (service: UpdateAlertService) => {
    expect(service).toBeTruthy();
  }));
});
