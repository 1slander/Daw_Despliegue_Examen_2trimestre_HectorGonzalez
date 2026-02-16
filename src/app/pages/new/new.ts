import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Series } from '../../services/series';
import { ISeries } from '../../models/iseries';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new',
  imports: [ReactiveFormsModule],
  templateUrl: './new.html',
  styleUrl: './new.css',
})
export class New {
  private seriesService = inject(Series);
  private router = inject(Router);

  form = new FormGroup({
    title: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),

    channel: new FormControl('', { nonNullable: true, validators: [Validators.required] }),

    rating: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0), Validators.max(10)],
    }),
  });

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload: ISeries = {
      id: Math.floor(Math.random() * 1000000),
      title: this.form.controls.title.value,
      channel: this.form.controls.channel.value,
      rating: this.form.controls.rating.value,
    };

    const request$ = this.seriesService.create(payload);

    request$.subscribe({
      next: (res) => {
        alert(`Serie creada con ID: ${res.id}`);
        this.router.navigate(['/home']);
      },
      error: (e) => console.error('Error guardando: ', e),
    });
  }
}
