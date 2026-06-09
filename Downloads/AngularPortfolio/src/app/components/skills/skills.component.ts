import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill {
  name: string;
  icon: string;
  category: string;
  level: number;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  activeCategory = 'all';

  categories = ['all', 'backend', 'frontend', 'database', 'devops'];

  skills: Skill[] = [
    { name: 'Java', icon: '☕', category: 'backend', level: 90 },
    { name: 'Spring Boot', icon: '🍃', category: 'backend', level: 88 },
    { name: 'C#', icon: '◈', category: 'backend', level: 85 },
    { name: '.NET Core', icon: '⬡', category: 'backend', level: 82 },
    { name: 'Node.js', icon: '⬢', category: 'backend', level: 76 },
    { name: 'REST APIs', icon: '⇄', category: 'backend', level: 92 },
    { name: 'Angular', icon: '△', category: 'frontend', level: 85 },
    { name: 'React', icon: '◎', category: 'frontend', level: 88 },
    { name: 'Next.js', icon: '▲', category: 'frontend', level: 82 },
    { name: 'TypeScript', icon: '⟨ ⟩', category: 'frontend', level: 88 },
    { name: 'SCSS / CSS', icon: '◇', category: 'frontend', level: 86 },
    { name: 'MySQL', icon: '⛃', category: 'database', level: 85 },
    { name: 'PostgreSQL', icon: '⛁', category: 'database', level: 82 },
    { name: 'MongoDB', icon: '◉', category: 'database', level: 74 },
    { name: 'Redis', icon: '◈', category: 'database', level: 68 },
    { name: 'GitHub Actions', icon: '⚙', category: 'devops', level: 80 },
    { name: 'Azure', icon: '☁', category: 'devops', level: 72 },
    { name: 'Docker', icon: '⬡', category: 'devops', level: 74 },
  ];

  get filteredSkills(): Skill[] {
    return this.activeCategory === 'all'
      ? this.skills
      : this.skills.filter(s => s.category === this.activeCategory);
  }

  setCategory(cat: string) {
    this.activeCategory = cat;
  }
}
