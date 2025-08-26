import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SearchService } from '../../service/search';
import { BusBookingPassenger, IScheduleData } from '../../model/model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-book-ticket',
  imports: [DatePipe],
  templateUrl: './book-ticket.html',
  styleUrl: './book-ticket.css'
})
export class BookTicket {
  private activatedRoute = inject(ActivatedRoute);
  searchService = inject(SearchService);
  scheduleData!: IScheduleData;
  seatNoList: number []=[];
  selectedSeatArray: BusBookingPassenger[] = [];

  constructor() {
    this.activatedRoute.params.subscribe((params) => {
      // debugger;
      const scheduleId = params['scheduleId'];
      this.getBusDetails(scheduleId);
    });
  }

  getBusDetails(scheduleId: number) {
    this.searchService.getBusScheduleById(scheduleId).subscribe((res:IScheduleData)=>{
      this.scheduleData = res;
      for (let index = 1; index <= this.scheduleData.totalSeats; index++) {
        this.seatNoList.push(index);
      }      
    })
  }
}
