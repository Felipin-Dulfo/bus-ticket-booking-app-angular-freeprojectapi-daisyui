import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SearchService } from '../../services/search';
import { Booking, BusBookingPassenger, IScheduleData } from '../../model/model';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-book-ticket',
  imports: [DatePipe, FormsModule],
  templateUrl: './book-ticket.html',
  styleUrl: './book-ticket.css'
})
export class BookTicket {
  private activatedRoute = inject(ActivatedRoute);
  searchService = inject(SearchService);
  scheduleData!: IScheduleData;
  seatNoList: number[] = [];
  selectedSeatArray: BusBookingPassenger[] = [];
  bookTicketObj: Booking = new Booking();
  bookedSeatList: number[] = [];

  constructor() {
    this.activatedRoute.params.subscribe((params) => {
      // debugger;
      const scheduleId = params['scheduleId'];
      this.bookTicketObj.custId = 10391;
      this.bookTicketObj.scheduleId = scheduleId;
      this.bookTicketObj.bookingDate = new Date();
      this.getBusDetails(scheduleId);
      this.getBookedSeats(scheduleId);
    });
  }

  getBusDetails(scheduleId: number) {
    this.searchService.getBusScheduleById(scheduleId).subscribe((res: IScheduleData) => {
      this.scheduleData = res;
      for (let index = 1; index <= this.scheduleData.totalSeats; index++) {
        this.seatNoList.push(index);
      }
    })
  }

  getBookedSeats(scheduleId: number) {
    this.searchService.getBookedSeats(scheduleId).subscribe((res:any) => {
      this.bookedSeatList = res;
    })
  }

  isSeatSelected(seatNo: number) {
    const check = this.selectedSeatArray.find(m => m.seatNo == seatNo);
    if (check) {
      return true;
    } else {
      return false;
    }
  }

  isSeatAvailable(seatNo: number) {
    const check = this.bookedSeatList.find(m => m == seatNo);
    if (check) {
      return true;
    } else {
      return false;
    }
  }

  onSelect(seatNo: number) {

    const isExistIndex = this.selectedSeatArray.findIndex(m => m.seatNo == seatNo);

    if (isExistIndex != -1) {
      this.selectedSeatArray.splice(isExistIndex, 1);
    } else {
      const newPassengerData: BusBookingPassenger = {
        seatNo: seatNo,
        age: 0,
        bookingId: 0,
        gender: '',
        passengerId: 0,
        passengerName: ''
      }
      this.selectedSeatArray.push(newPassengerData);
    }
  }

  bookTicket() {
    this.bookTicketObj.busBookingPassengers = this.selectedSeatArray;
    // Insert to db
    // this.searchService.createNewBooking(this.bookTicketObj).subscribe((res: any) => {
    //   alert("Ticket Booked Success");
    // })
    console.log(this.selectedSeatArray);
    console.log("Separator");
    console.log(this.bookTicketObj.busBookingPassengers);

  }
}
