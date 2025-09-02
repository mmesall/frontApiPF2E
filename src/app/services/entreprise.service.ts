import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Entreprise } from '../models/entreprise';

@Injectable({ providedIn: 'root' })

export class EntrepriseService {

  private base = '/api/entreprises';

  constructor(private http: HttpClient) {}

  getAll(): Observable<any> {
    return this.http.get<any>(this.base); // Laravel renvoie une pagination
  }

  getOne(id: number): Observable<Entreprise> {
    return this.http.get<Entreprise>(`${this.base}/${id}`);
  }

  create(data: FormData | Entreprise): Observable<Entreprise> {
    return this.http.post<Entreprise>(this.base, data);
  }

  update(id: number, data: FormData | Partial<Entreprise>): Observable<Entreprise> {
    return this.http.post<Entreprise>(`${this.base}/${id}?_method=PUT`, data); 
    // pour gérer les fichiers avec Laravel
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }

  enable(id: number): Observable<any> {
    return this.http.post(`${this.base}/${id}/enable`, {});
  }

  disable(id: number): Observable<any> {
    return this.http.post(`${this.base}/${id}/disable`, {});
  }

  validateSignup(id: number): Observable<any> {
    return this.http.post(`${this.base}/${id}/validate-signup`, {});
  }

  presignup(data: Entreprise): Observable<any> {
    return this.http.post(`${this.base}/presignup`, data);
  }

  endsignup(id: number, payload: any): Observable<any> {
    return this.http.post(`${this.base}/${id}/endsignup`, payload);
  }
}
