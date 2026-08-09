import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Suvichar } from '../models/suvichar';

@Injectable({
  providedIn: 'root',
})
export class SuvicharService {
  // private apiUrl = "http://localhost:8081/api/suvichars";
  private apiUrl = "https://mood-swing-q2vt.onrender.com/api/suvichars";
  constructor(private http: HttpClient) {}
  getAllSuvichars() : Observable<Suvichar[]> {
    return this.http.get<Suvichar[]>(this.apiUrl);
  }
  createSuvichar(suvichar: Suvichar) : Observable<Suvichar> {
    return this.http.post<Suvichar>(this.apiUrl, suvichar);
  }
  updateSuvichar(id: number, suvichar: Suvichar) : Observable<Suvichar> {
    return this.http.put<Suvichar> (`${this.apiUrl}/${id}`, suvichar);
  }
  deleteSuvichar(id: number) : Observable<Suvichar> {
    return this.http.delete<Suvichar> (`${this.apiUrl}/${id}`);
  }
}
