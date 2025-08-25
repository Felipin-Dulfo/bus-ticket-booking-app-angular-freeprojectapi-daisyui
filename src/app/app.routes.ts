import { Routes } from '@angular/router';
import { SearchComponent } from './pages/search/search';
import { SearchResult } from './pages/search-result/search-result';
import { BookTicket } from './pages/book-ticket/book-ticket';
import { MyBookings } from './pages/my-bookings/my-bookings';

export const routes: Routes = [
    {
        path: "",
        redirectTo: "search",
        pathMatch: "full"
    },
    {
        path: "search",
        component: SearchComponent
    },
    {
        path: "search-result/:from/:to/:date",
        component: SearchResult
    },
    {
        path: "book-ticket/:scheduleId",
        component: BookTicket
    },
    {
        path: "my-booking",
        component: MyBookings
    }
];
