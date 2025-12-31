import { Component } from '@angular/core';
import {Appointment} from '../model/appointment';

@Component({
  selector: 'app-appointment-list',
  imports: [],
  templateUrl: './appointment-list.html',
  styleUrl: './appointment-list.css',
})
export class AppointmentList {
  appointments: Appointment[] = []
  constructor() {
    this.appointments.push({
      id: 1,
      title: 'Take dog for a walk',
      date: new Date('2025-12-31')
    });
    this.appointments.push({
      id: 2,
      title: 'Take cat for a walk',
      date: new Date('2025-12-31')
    });
  }
}
