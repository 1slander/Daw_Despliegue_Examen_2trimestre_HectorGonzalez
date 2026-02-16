import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ISeries } from '../models/iseries';

@Injectable({
  providedIn: 'root',
})
export class Series {
  private readonly url = 'https://peticiones.online/api/series';

  private http = inject(HttpClient);

  getAll(): Observable<ISeries[]> {
    return this.http.get<ISeries[]>(this.url);
  }

  create(serie: ISeries) {
    return this.http.post<ISeries>(this.url, serie);
  }
}
