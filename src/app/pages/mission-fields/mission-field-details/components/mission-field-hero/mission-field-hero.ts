import { Component, Input, OnChanges, OnDestroy, OnChanges as OnChangesType } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../../../../../shared/scroll-reveal';
import { MissionField } from '../../../mission-field-data';
import { NotificationReminder } from '../../../../../shared/notification-reminder/notification-reminder';

@Component({
  selector: 'app-mission-field-hero',
  standalone: true,
  imports: [RouterLink, ScrollReveal, NotificationReminder],
  templateUrl: './mission-field-hero.html',
  styleUrl: './mission-field-hero.css',
})
export class MissionFieldHero implements OnChanges, OnDestroy {
  @Input({ required: true }) field!: MissionField;

  currentImageIndex = 0;
  private carouselInterval?: ReturnType<typeof setInterval>;

  get currentImage(): string {
    return this.field?.images?.[this.currentImageIndex] || '/images/home-img4.jpeg';
  }

  ngOnChanges(): void {
    this.currentImageIndex = 0;
    this.startCarousel();
  }

  private startCarousel(): void {
    if (this.carouselInterval) {
      clearInterval(this.carouselInterval);
    }

    if (!this.field?.images || this.field.images.length <= 1) {
      return;
    }

    this.carouselInterval = setInterval(() => {
      this.currentImageIndex = (this.currentImageIndex + 1) % this.field.images.length;
    }, 5000);
  }

  ngOnDestroy(): void {
    if (this.carouselInterval) {
      clearInterval(this.carouselInterval);
    }
  }
}
