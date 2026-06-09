import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Experience {
  company: string;
  role: string;
  period: string;
  type: string;
  current?: boolean;
  description: string[];
  tags: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent {
  experiences: Experience[] = [
    {
      company: 'Sharecase',
      role: 'Full Stack Engineer',
      period: 'Jan 2026 – Present',
      type: 'Contract',
      current: true,
      description: [
        'Building consumer social platform MVP from the ground up',
        'Architecting RESTful microservices with Spring Boot and PostgreSQL',
        'Developing Angular 17 frontend with real-time feature integrations',
        'Automated CI/CD pipelines with GitHub Actions for zero-downtime deploys'
      ],
      tags: ['Spring Boot', 'Angular', 'TypeScript', 'PostgreSQL', 'GitHub Actions']
    },
    {
      company: 'FyndMe',
      role: 'Full Stack Engineer',
      period: 'Jun 2025 – Aug 2025',
      type: 'Full-time',
      description: [
        'Delivered full-stack features across the FyndMe consumer platform',
        'Built performant React / Next.js pages with SSR and dynamic routing',
        'Developed REST API endpoints using Node.js / Express',
        'Collaborated with design team to implement pixel-accurate UI components'
      ],
      tags: ['React', 'Next.js', 'Node.js', 'MongoDB', 'TypeScript']
    },
    {
      company: 'Wichita State University',
      role: 'CAD Student Assistant',
      period: 'Feb 2025 – May 2025',
      type: 'Part-time',
      description: [
        'Supported students in software engineering and CAD coursework',
        'Maintained lab computing environments and software configurations',
        'Delivered technical workshops and one-on-one coding assistance'
      ],
      tags: ['Teaching', 'Technical Support', 'Computer Science']
    },
    {
      company: 'Accenture',
      role: 'Custom Software Engineer',
      period: '2021 – 2023',
      type: 'Full-time',
      description: [
        'Engineered enterprise banking systems for JP Morgan Chase engagement',
        'Built Java / Spring Boot microservices for high-volume transaction processing',
        'Developed C# / .NET Core APIs integrated with core banking infrastructure',
        'Delivered in cross-functional Agile teams with strict SLA requirements'
      ],
      tags: ['Java', 'Spring Boot', 'C#', '.NET Core', 'SQL Server', 'Agile']
    }
  ];
}
