import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component'; // Assuming AppComponent is standalone
import { NavbarComponent } from './components/navbar/navbar'; // Assuming NavbarComponent is standalone
import { AboutComponent } from './components/about/about'; // Assuming AboutComponent is standalone
import { ProjectsComponent } from './components/projects/projects'; // Assuming ProjectsComponent is standalone
import { ContactComponent } from './components/contact/contact'; // Assuming ContactComponent is standalone
@NgModule({
  declarations: [], // No declarations needed for standalone components
  imports: [
    BrowserModule,
    FormsModule,
    AppComponent, // Import AppComponent as it is standalone
    NavbarComponent, AboutComponent, ProjectsComponent, ContactComponent // Import standalone components
  ],
  providers: [],
  // bootstrap: [AppComponent] // AppComponent is standalone, so it's bootstrapped via main.ts
})
export class AppModule { }