import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Series } from '../../services/series';
import { Observable } from 'rxjs';
import { ISeries } from '../../models/iseries';

@Component({
  selector: 'app-home',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private seriesService = inject(Series);

  series$!: Observable<ISeries[]>;

  ngOnInit() {
    this.series$ = this.seriesService.getAll();
  }
}
