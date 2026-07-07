import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

// This is the standard way to start a modern Angular standalone application.
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));