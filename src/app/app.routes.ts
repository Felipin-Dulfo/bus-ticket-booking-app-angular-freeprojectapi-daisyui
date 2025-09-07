import { Routes } from '@angular/router';
import { SearchComponent } from './pages/search/search';
import { SearchResult } from './pages/search-result/search-result';
import { BookTicket } from './pages/book-ticket/book-ticket';
import { MyBookings } from './pages/my-bookings/my-bookings';

import { AuthGuard, redirectUnauthorizedTo } from '@angular/fire/auth-guard';
import { UserResolver } from './services/user.resolver';
import { WelcomePage } from './components/welcome-page/welcome-page';
import { SignIn } from './components/auth/sign-in/sign-in';
import { SignUp } from './components/auth/sign-up/sign-up';

const redirectToLogin = () => redirectUnauthorizedTo('/auth/sign-in');

export const routes: Routes = [
    // {
    //     path: "",
    //     redirectTo: "search",
    //     pathMatch: "full"
    // },
    {
        path: '',
        component: SearchComponent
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
    }, 
    {
        path: 'auth',
        loadChildren: () => import('./components/auth/auth-module')
            .then(m => m.AuthModule)
    },
    {
        path: 'dashboard',
        loadChildren: () => import('./components/dashboard/dashboard-module')
            .then(m => m.DashboardModule),
        canActivate: [AuthGuard],   
        data: {
            authGuardPipe: redirectToLogin
        },
        resolve: {
            user: UserResolver
        }
    }    
];
