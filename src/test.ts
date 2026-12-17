// Test entry point: sets up zone.js testing and the Angular test environment.

import 'zone.js/testing';
import { getTestBed } from '@angular/core/testing';
import {
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting
} from '@angular/platform-browser-dynamic/testing';

// First, initialize the Angular testing environment.
getTestBed().initTestEnvironment(
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting()
);
// Spec files are discovered by the Karma builder (default include: **/*.spec.ts);
// webpack's require.context is no longer available here.
