import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Booking, IScheduleData } from '../model/model';

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  http = inject(HttpClient);

  apiUrl: string = "https://api.freeprojectapi.com/api/BusBooking/";

  constructor() {}

  searchBus(fromId: string, toId: string, date: string) {
    // return this.http.get("https://api.freeprojectapi.com/api/BusBooking/searchBus2?fromLocation="+fromId+"&toLocation="+toId+"&travelDate="+date+"");
    return this.http.get(`${this.apiUrl}searchBus2?fromLocation=${fromId}&toLocation=${toId}&travelDate=${date}`);
  } 

  getBusScheduleById(scheduleId: number) : Observable<IScheduleData> {
    return this.http.get<IScheduleData>(`${this.apiUrl}GetBusScheduleById?id=${scheduleId}`);
  }

  createNewBooking(obj: Booking) {
    return this.http.post(`${this.apiUrl}PostBusBooking`,obj);
  }

  getBookedSeats(scheduleId: number) {
    return this.http.get(`${this.apiUrl}getBookedSeats?shceduleId=${scheduleId}`)
  }
  
}
