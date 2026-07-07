import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  githubUrl?: string;
  featured: boolean;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.css']
})
export class ProjectsComponent {
  selectedFilter = 'all';

  filters = [
    { value: 'all', label: 'All Projects' },
    { value: 'web', label: 'Web Apps' },
    { value: 'mobile', label: 'Mobile' },
    { value: 'design', label: 'Design' }
  ];

  projects: Project[] = [
    {
      id: 1,
      title: 'Fitness App',
      description: 'A fitness website with workout plans, exercise tracking, and health tips for a healthier lifestyle.',
      image: '/assets/fitness.png',
      tags: ['HTML', 'CSS', 'JavaScript'],
      githubUrl: 'https://github.com/kisabatool48/Fitness_Website.git',
      featured: true
    },
    {
      id: 2,
      title: 'Facial Recognition App',
      description: 'A facial recognition system that can recognize faces and mark attendance.',
      image: '/assets/faceattendence.png',
      tags: ['Python', 'PHP'],
      githubUrl: 'https://github.com/kisabatool48/Face-Recognition.git',
      featured: true
    },
    {
      id: 4,
      title: 'Medi-Bridge',
      description: 'A medical website that connects different donors, hospitals, and blood banks.',
      image: '/assets/medi-bridge.png',
      tags: ['HTML', 'CSS', 'JavaScript'],
      githubUrl: 'https://github.com/kisabatool48/Medi-Bridge-Website.git',
      featured: true
    },
  ];

  get filteredProjects(): Project[] {
    if (this.selectedFilter === 'all') {
      return this.projects;
    }
    // Add filtering logic based on tags or categories
    return this.projects;
  }

  setFilter(filter: string): void {
    this.selectedFilter = filter;
  }
}