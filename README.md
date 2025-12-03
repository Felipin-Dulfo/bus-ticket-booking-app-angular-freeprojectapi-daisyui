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

-   Secure Authentication -- Email/password & Google sign-in
-   Bus Search System -- Filter by origin, destination, and date
-   Seat Selection UI -- Visual seat availability indicators
-   Booking Management -- View, track, and manage all bookings
-   DaisyUI + Tailwind CSS -- Modern and responsive styling
-   Complete Location Selector -- Region → Province → Municipality →
    Barangay
-   Firebase Integration -- Authentication + Firestore storage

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

## Usage

### Searching for Buses

``` typescript
searchService.searchBuses(criteria).subscribe(...)
```

### Booking Tickets

``` typescript
searchService.createNewBooking(booking).subscribe(...)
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

