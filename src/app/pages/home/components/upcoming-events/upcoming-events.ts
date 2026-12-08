import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../../../../shared/scroll-reveal';
import { UpcomingProgramsDataService } from './upcoming-programs-data';

@Component({
  selector: 'app-upcoming-events',
  imports: [ScrollReveal, RouterLink],
  templateUrl: './upcoming-events.html',
  styleUrl: './upcoming-events.css',
})
export class UpcomingEvents {
  private upcomingProgramsDataService = inject(UpcomingProgramsDataService);

  programs = this.upcomingProgramsDataService.getPrograms();
}
