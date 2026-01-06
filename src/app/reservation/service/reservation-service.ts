import { Injectable } from '@angular/core';
import { ReservationModel } from '../model/reservation-model';
import { HttpClient } from "@angular/common/http";
import {catchError, Observable, throwError} from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class ReservationService {
  constructor(private http: HttpClient) {}

  private apiUrl = "http://localhost:3001";


  getReservations(): Observable<ReservationModel[]> {
    return this.http.get<ReservationModel[]>(this.apiUrl + "/reservations").pipe(
        catchError(error => {
          console.error('API Fehler', error);
          return throwError(() => error);
        })
    );
  }

  getReservation(id: string): Observable<ReservationModel> {
    return this.http.get<ReservationModel>(this.apiUrl + "/reservation/"+id).pipe(
        catchError(error => {
          console.error('API Fehler', error);
          return throwError(() => error);
        })
    );
  }

  addReservation(reservation: ReservationModel): void {

    reservation.id = crypto.randomUUID()

    this.http.post(this.apiUrl + "/reservation/", reservation, { responseType: 'text' }).pipe(
        catchError(error => {
          console.error('API Fehler', error);
          return throwError(() => error);
        })
    ).subscribe({
      next: res => console.log(res), // "Created"
      error: err => console.error(err)
    });

  }

  deleteReservation(id: string): Observable<void> {
    return this.http.delete<void>(this.apiUrl +  "/reservation/"+id).pipe(
        catchError(error => {
          console.error('API Fehler', error);
          return throwError(() => error);
        })
    );
  }

  updateReservation(id: string, updatedReservation: ReservationModel): void {
    console.log(updatedReservation);
    this.http.put<ReservationModel>(this.apiUrl +  "/reservation/"+id, updatedReservation).pipe(
        catchError(error => {
          console.error('API Fehler', error);
          return throwError(() => error);
        })
    ).subscribe();
  }
}
