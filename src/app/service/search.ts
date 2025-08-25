import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  http = inject(HttpClient);

  constructor() {}

  searchBus(fromId: string, toId: string, date: string) {
    return this.http.get("https://api.freeprojectapi.com/api/BusBooking/searchBus2?fromLocation="+fromId+"&toLocation="+toId+"&travelDate="+date+"");
  }
  
}
