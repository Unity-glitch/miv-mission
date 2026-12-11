import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../scroll-reveal';

@Component({
  selector: 'app-hero-section',
  imports: [RouterLink, ScrollReveal],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css',
})
export class HeroSection implements OnInit, OnDestroy {


  images = [
    '/kuburu/kuburu1.jpeg',
    '/kuburu/kuburu2.jpeg',
    '/kuburu/kuburu3.jpeg',
    '/Gbinirun/gbinirun1.jpeg',
    '/Gbinirun/gbinirun2.jpeg',
    '/Gbinirun/gbinirun3.jpeg',
  ];

  activeImageIndex = 0;
  imageInterval: ReturnType<typeof setInterval> | undefined;

  ngOnInit(): void {
    this.imageInterval = setInterval(() => {
      this.activeImageIndex = (this.activeImageIndex + 1) % this.images.length;
    }, 5000);
  }

  ngOnDestroy(): void {
    if (this.imageInterval) {
      clearInterval(this.imageInterval);
    }
  }
}
