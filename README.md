# 🚌 Bus Booking System

A modern and feature-rich **Angular 20** application for searching
buses, selecting seats, and managing bookings --- powered by
**Firebase** and beautifully styled with **DaisyUI**.

## Overview

The **Bus Booking System** is a complete ticket-booking platform built
with Angular 20, TypeScript, Firebase Authentication, and Firestore.
Users can search for buses, select seats visually, authenticate
securely, and manage their bookings --- all within a fast and responsive
UI.

### Key Features

-   Secure Authentication --- Email/password & Google sign-in
-   Bus Search System --- Filter by origin, destination, and date
-   Seat Selection UI --- Visual seat availability indicators
-   Booking Management --- View, track, and manage all bookings
-   DaisyUI + Tailwind CSS --- Modern and responsive styling
-   Complete Location Selector --- Region → Province → Municipality →
    Barangay
-   Firebase Integration --- Authentication + Firestore storage

## Features

### Core Functionality

-   Full authentication flow
-   Bus search with filters
-   Interactive seat selection UI
-   Booking management dashboard
-   Fully responsive layout

### Technical Features

-   Angular 20 + TypeScript
-   Firebase Authentication
-   Firestore Database
-   DaisyUI (Tailwind CSS)
-   Angular Material
-   Reactive Forms

## Tech Stack

### Primary Technologies

-   Angular 20
-   TypeScript
-   DaisyUI + Tailwind CSS
-   Angular Material
-   Firebase Authentication
-   Firebase Firestore

## Installation

### Prerequisites

-   Node.js
-   npm or yarn
-   Angular CLI
-   Firebase project

### Quick Start

``` bash
git clone https://github.com/yourusername/bus-booking.git
cd bus-booking
npm install
ng serve
```

## Basic Usage

### Searching for Buses

``` typescript
import { SearchService } from './services/search.service';
import { Search } from './model/model';

constructor(private searchService: SearchService) {}

searchBuses() {
  const searchCriteria: Search = {
    fromLocationId: '123',
    toLocationId: '456',
    date: '2023-12-25'
  };

  this.searchService.searchBuses(searchCriteria).subscribe(
    (results) => {
      console.log('Search results:', results);
    },
    (error) => {
      console.error('Error searching buses:', error);
    }
  );
}
```

### Booking a Ticket

``` typescript
import { Booking, BusBookingPassenger } from './model/model';

bookTicket() {
  const booking: Booking = new Booking();
  booking.custId = 10391;
  booking.scheduleId = 1;
  booking.bookingDate = new Date();

  const passengers: BusBookingPassenger[] = [
    {
      passengerId: 0,
      bookingId: 0,
      passengerName: 'John Doe',
      age: 30,
      gender: 'male',
      seatNo: 10
    },
    {
      passengerId: 0,
      bookingId: 0,
      passengerName: 'Jane Doe',
      age: 28,
      gender: 'female',
      seatNo: 12
    }
  ];

  booking.busBookingPassengers = passengers;

  this.searchService.createNewBooking(booking).subscribe(
    (response) => {
      console.log('Booking successful:', response);
    },
    (error) => {
      console.error('Error booking ticket:', error);
    }
  );
}
```

## Project Structure

    bus-booking/
    ├── src/
    │   ├── app/
    │   │   ├── components/          
    │   │   │   ├── auth/             
    │   │   │   ├── dashboard/        
    │   │   │   ├── shared/           
    │   │   │   └── welcome-page/
    │   │   ├── pages/                
    │   │   │   ├── book-ticket/      
    │   │   │   ├── my-bookings/      
    │   │   │   ├── search/           
    │   │   │   └── search-result/    
    │   │   ├── model/                
    │   │   ├── services/             
    │   │   ├── app.config.ts         
    │   │   ├── app.routes.ts         
    │   │   ├── app.html              
    │   │   └── app.ts                
    │   ├── assets/                   
    │   ├── environments/             
    │   ├── styles.css                
    │   └── custom-theme.scss         
    ├── public/
    │   └── philippine_provinces_cities_municipalities_and_barangays_2019v2.json
    ├── angular.json                  
    ├── package.json                  
    ├── tsconfig.json                 
    ├── .editorconfig                 
    ├── .gitignore                    
    └── README.md
