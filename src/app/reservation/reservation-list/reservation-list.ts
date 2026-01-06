import {Component, OnInit, signal} from '@angular/core';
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
export class ReservationList implements OnInit {
  reservations: ReservationModel[] = [];
  loading = signal(true);
  constructor(private reservationService: ReservationService){}

  ngOnInit(): void {
    this.reservationService.getReservations().subscribe(res => {
      this.reservations = res;
      this.loading.set(false);
      console.log("loading false");
      console.log(this.reservations);
    });
  }

  deleteReservation(id: string){
    this.reservationService.deleteReservation(id).subscribe(()=>console.log('Reservation Deleted', id));
  }
}
