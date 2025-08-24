import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faSearch, faTicket } from '@fortawesome/free-solid-svg-icons';
import { Search } from '../../model/model';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-search',
  imports: [FontAwesomeModule, FormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css'
})
export class SearchComponent implements OnInit{
  faSearch = faSearch;
  faTicket = faTicket;

  http = inject(HttpClient);
  locationList:any[] = [];
  searchObj: Search = new Search();

  private router = inject(Router);  

  ngOnInit(): void {
    // debugger;
    this.getAllocation();
  }
  
  getAllocation() {
    // debugger;
    this.http.get("https://api.freeprojectapi.com/api/BusBooking/GetBusLocations").subscribe((res:any)=>{
      // debugger;
      this.locationList = res;
      // console.log(this.locationList);
    })
  }

  searchBus() {
    //  this.http.get("https://api.freeprojectapi.com/api/BusBooking/searchBus2?fromLocation="+this.searchObj.fromLocationId+"&toLocation="+this.searchObj.toLocationId+"&travelDate="+this.searchObj.date+"").subscribe((res:any)=>{      
      // debugger;
    //  });
    this.router.navigate([
      'search-result/', 
      this.searchObj.fromLocationId,
      this.searchObj.toLocationId,
      this.searchObj.date
    ]);
  }

}

