import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent implements OnInit, OnDestroy {
  displayText = '';
  private phrases = [
    'Full Stack Developer',
    'Java & Spring Boot Engineer',
    'Angular & React Developer',
    'C# & .NET Specialist',
    'Cloud & CI/CD Enthusiast'
  ];
  private phraseIndex = 0;
  private charIndex = 0;
  private isDeleting = false;
  private timer: ReturnType<typeof setTimeout> | null = null;

  ngOnInit() {
    setTimeout(() => this.type(), 800);
  }

  ngOnDestroy() {
    if (this.timer) clearTimeout(this.timer);
  }

  private type() {
    const current = this.phrases[this.phraseIndex];

    if (this.isDeleting) {
      this.displayText = current.substring(0, this.charIndex - 1);
      this.charIndex--;
    } else {
      this.displayText = current.substring(0, this.charIndex + 1);
      this.charIndex++;
    }

    let speed = this.isDeleting ? 55 : 95;

    if (!this.isDeleting && this.charIndex === current.length) {
      speed = 2200;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.phraseIndex = (this.phraseIndex + 1) % this.phrases.length;
      speed = 500;
    }

    this.timer = setTimeout(() => this.type(), speed);
  }
}
