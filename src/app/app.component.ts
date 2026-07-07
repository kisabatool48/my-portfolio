import { Component, AfterViewInit } from '@angular/core';
import { ContactComponent } from "./components/contact/contact";
import { ProjectsComponent } from "./components/projects/projects";
import { AboutComponent } from "./components/about/about";
import { NavbarComponent } from "./components/navbar/navbar";

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [ContactComponent, ProjectsComponent, AboutComponent, NavbarComponent]
})
export class AppComponent implements AfterViewInit {
  title = 'My Portfolio';
  isDarkMode = false;

  constructor() {
    const savedTheme = localStorage.getItem('theme');
    this.isDarkMode = savedTheme === 'dark';
    if (this.isDarkMode) {
      document.body.classList.add('dark-theme');
    }
  }

  ngAfterViewInit() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
  }
}