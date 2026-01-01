import {Component, OnInit} from '@angular/core';
import {Appointment} from '../model/appointment';
import {FormsModule} from '@angular/forms';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-appointment-list',
  imports: [
    FormsModule,
    DatePipe
  ],
  templateUrl: './appointment-list.html',
  styleUrl: './appointment-list.css',
})
export class AppointmentList implements OnInit {

  newAppointmentTitle = ""
  newAppointmentDate = new Date().toISOString().substring(0, 10);
  appointments: Appointment[] = []
  ngOnInit() {
    const stored = localStorage.getItem('appointments');
    if (stored) {
      this.appointments = JSON.parse(stored);
    }
  }
  addAppointment(){
    if(this.newAppointmentTitle.trim().length && this.newAppointmentDate){
      const [y, m, d] = this.newAppointmentDate.split('-').map(Number);
      const localDate = new Date(y, m - 1, d);
      this.appointments.push({id: crypto.randomUUID(), title: this.newAppointmentTitle, date: localDate})
      this.newAppointmentDate = new Date().toISOString().substring(0, 10);
      this.newAppointmentTitle = "";
      localStorage.setItem('appointments', JSON.stringify(this.appointments));
    }
  }

  delAppointment(id: string) {
    this.appointments = this.appointments.filter(appointment => appointment.id !== id);
    localStorage.setItem('appointments', JSON.stringify(this.appointments));
  }
}
