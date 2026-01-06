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
  private reservations: ReservationModel[] = [];


  getReservations(): Observable<ReservationModel[]> {
    return this.http.get<ReservationModel[]>(this.apiUrl + "/reservations").pipe(
        catchError(error => {
          console.error('API Fehler', error);
          return throwError(() => error);
        })
    );
  }

  getReservation(id: string): ReservationModel | undefined {
    return this.reservations.find(res => res.id === id);
  }

  addReservation(reservation: ReservationModel): void {

    reservation.id = crypto.randomUUID()

    this.reservations.push(reservation);
  }

  deleteReservation(id: string): void {
    let index = this.reservations.findIndex(res => res.id === id);
    this.reservations.splice(index,1)
  }

  updateReservation(id: string, updatedReservation: ReservationModel): void {
    let index = this.reservations.findIndex(res => res.id === id);
    this.reservations[index] = updatedReservation;
  }
}
