import { Component } from '@angular/core';
import {ReservationService} from '../service/reservation-service';
import {ReservationModel} from '../model/reservation-model';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-reservation-list',
  imports: [
    RouterLink
  ],
  templateUrl: './reservation-list.html',
  styleUrl: './reservation-list.css',
})
export class ReservationList {
  reservations: ReservationModel[] = [];

  constructor(private reservationService: ReservationService){}

  ngOnInit(): void {
    this.reservationService.getReservations().subscribe({
      next: res => {
        if (!Array.isArray(res)) {
          console.error('Unerwartete Antwort vom Server', res);
          return;
        }
        this.reservations = res;
      },
      error: err => console.error('HTTP Fehler', err)
    })
  }

  deleteReservation(id: string){
    this.reservationService.deleteReservation(id);
  }
}
