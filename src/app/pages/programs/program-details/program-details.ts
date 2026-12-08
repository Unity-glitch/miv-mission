import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  UpcomingProgram,
  UpcomingProgramsDataService,
} from '../../home/components/upcoming-events/upcoming-programs-data';

@Component({
  selector: 'app-program-details',
  imports: [RouterLink],
  templateUrl: './program-details.html',
  styleUrl: './program-details.css',
})
export class ProgramDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private destroyRef = inject(DestroyRef);
  private programsService = inject(UpcomingProgramsDataService);

  program: UpcomingProgram | undefined;

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const slug = params.get('slug');

      this.program = slug ? this.programsService.getProgramBySlug(slug) : undefined;
    });
  }
}
