import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  description: string;
  tags: string[];
  github: string;
  demo?: string;
  featured?: boolean;
  status: 'Completed' | 'In Progress';
  gradient: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      title: 'Real Estate Portfolio',
      description: 'Full-featured real estate business portfolio with dynamic property listings, agent profiles, interactive search filters, and a modern dark glassmorphism UI.',
      tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React'],
      github: 'https://github.com/Sambasiva487',
      featured: true,
      status: 'Completed',
      gradient: 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(34,211,238,0.15))'
    },
    {
      title: 'Freight Forwarder Form',
      description: 'Multi-step business portfolio form for freight forwarding companies. Dynamic product & services management with step validation and progress tracking.',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
      github: 'https://github.com/Sambasiva487',
      featured: true,
      status: 'Completed',
      gradient: 'linear-gradient(135deg, rgba(59,130,246,0.25), rgba(124,58,237,0.2))'
    },
    {
      title: 'Sharecase Social Platform',
      description: 'Consumer social platform MVP with real-time feeds, user profiles, and social graph. Microservices backend with Angular frontend and CI/CD automation.',
      tags: ['Angular', 'Spring Boot', 'PostgreSQL', 'GitHub Actions'],
      github: 'https://github.com/Sambasiva487',
      status: 'In Progress',
      gradient: 'linear-gradient(135deg, rgba(34,211,238,0.2), rgba(168,85,247,0.15))'
    },
    {
      title: 'Banking Microservices',
      description: 'Enterprise-grade banking microservices for JP Morgan Chase. High-availability transaction processing, account management, and audit logging systems.',
      tags: ['Java', 'Spring Boot', 'C#', '.NET Core', 'SQL Server'],
      github: 'https://github.com/Sambasiva487',
      status: 'Completed',
      gradient: 'linear-gradient(135deg, rgba(251,146,60,0.15), rgba(124,58,237,0.2))'
    }
  ];
}
