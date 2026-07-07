import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class AboutComponent {
  stats = [
    { value: '3+', label: 'Years Experience' },
    { value: '5+', label: 'Projects Completed' },
    // { value: '30+', label: 'Happy Clients' },
    // { value: '15+', label: 'Technologies' }
  ];

  experiences = [
    {
      role: 'Frontend Developer',
      company: 'Dynamic Leo',
      period: '2025 - Present',
      description: 'Assists in frontend projects and web application development'
    },
    {
      role: 'Web Developer',
      company: 'Uniersity Projects',
      period: '2024 - present',
      description: 'Developed responsive websites and web applications for various university projects'
    },
    
  ];

  education = [
    {
      degree: 'Bachelor of Computer Science',
      institution: 'Institute of Space Technology, IST',
      year: '2023-2027',
      description: 'Specialized in Software Engineering and Web Development'
    },
    {
      degree: 'Web Development in React',
      institution: 'Coursera',
      year: '2025',
      description: 'Intensive program covering responsive web development'
    },
    {
      degree: 'Cybersecurity',
      institution: 'Google Professioanl Certificate',
      year: '2025',
      description: 'Getting hands on experaince to assess vulnerability'
    },
    {
      degree:'WordPress',
      institution: 'Coursera',
      year: '2025',
      description: 'Making websites with WordPress'
    }
  ];
}