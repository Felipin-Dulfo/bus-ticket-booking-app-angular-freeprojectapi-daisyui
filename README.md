```markdown
# Bus Booking System 🚌💨
## 🚀 Overview

Welcome to the **Bus Booking System**! This is a modern, full-featured Angular application built with TypeScript that allows users to search for bus schedules, book tickets, and manage their bookings. Built with Angular 20, Firebase for authentication, and DaisyUI for beautiful UI components, this application provides a seamless experience for both users and developers.

### Key Features:
✅ **User Authentication** - Secure sign-up, sign-in, and password recovery with Firebase
✅ **Bus Search** - Find available buses between any locations with date filtering
✅ **Seat Selection** - Visual seat selection interface for booking
✅ **Booking Management** - View and manage your bookings
✅ **Responsive UI** - Beautiful, modern interface with DaisyUI
✅ **Location Selector** - Comprehensive address selection with region, province, municipality, and barangay
✅ **Firebase Integration** - Secure authentication and data storage

---

## ✨ Features

### Core Functionality:
- **User Authentication System** with email/password and Google sign-in
- **Bus Search** with date and location filters
- **Interactive Seat Selection** with visual indicators
- **Booking Management** dashboard for users
- **Responsive Design** that works on all devices

### Technical Features:
- **Angular 20** with modern architecture
- **Firebase Authentication** for secure user management
- **DaisyUI** for beautiful, customizable components
- **Material Design** for consistent UI elements
- **TypeScript** for type safety and better developer experience

### Unique Aspects:
- **Comprehensive Location System** with nested region/province/municipality/barangay selection
- **Visual Seat Selection** with clear availability indicators
- **Complete Authentication Flow** with sign-up, sign-in, and password recovery
- **Modular Architecture** for easy extension and maintenance

---

## 🛠️ Tech Stack

### Primary Technologies:
- **Framework**: Angular 20
- **Language**: TypeScript
- **UI Framework**: DaisyUI (Tailwind CSS)
- **UI Components**: Angular Material
- **Authentication**: Firebase Authentication
- **Database**: Firebase Firestore (for user data)
- **State Management**: Reactive Forms
- **Testing**: Jasmine and Karma

### Development Tools:
- **Build Tool**: Angular CLI
- **Package Manager**: npm
- **Code Formatting**: Prettier
- **Editor Config**: EditorConfig
- **Version Control**: Git

### System Requirements:
- Node.js (v18 or higher)
- npm or yarn
- Angular CLI (v20 or higher)
- Firebase project (for authentication)

---

## 📦 Installation

### Prerequisites

Before you begin, ensure you have the following installed on your system:
- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Angular CLI](https://angular.dev/tools/cli) (v20 or higher)
- A [Firebase project](https://console.firebase.google.com/) for authentication

### Quick Start

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/bus-booking.git
   cd bus-booking
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up Firebase**:
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Add a new web app to your project
   - Copy the Firebase configuration object
   - Update the `app.config.ts` file with your Firebase config

4. **Run the development server**:
   ```bash
   ng serve
   ```

5. **Open in your browser**:
   Navigate to `http://localhost:4200` to see the application in action.

#### Development Setup:
For a development environment with all tools installed:
```bash
# Install Angular CLI globally (if not already installed)
npm install -g @angular/cli@latest

# Install all dependencies with dev dependencies
npm install
```

---

## 🎯 Usage

### Basic Usage

#### Searching for Buses
```typescript
// Example of how to use the search service in your component
import { SearchService } from './services/search.service';
import { Search } from './model/model';

constructor(private searchService: SearchService) {}

searchBuses() {
  const searchCriteria: Search = {
    fromLocationId: '123', // Replace with actual location ID
    toLocationId: '456',   // Replace with actual location ID
    date: '2023-12-25'     // Format: YYYY-MM-DD
  };

  this.searchService.searchBuses(searchCriteria).subscribe(
    (results) => {
      console.log('Search results:', results);
      // Handle results in your component
    },
    (error) => {
      console.error('Error searching buses:', error);
    }
  );
}
```

#### Booking a Ticket
```typescript
// Example of booking a ticket with selected seats
import { Booking, BusBookingPassenger } from './model/model';

bookTicket() {
  const booking: Booking = new Booking();
  booking.custId = 10391; // User ID
  booking.scheduleId = 1;  // Schedule ID from search results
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
      // Redirect to booking confirmation page
    },
    (error) => {
      console.error('Error booking ticket:', error);
    }
  );
}
```

## 📁 Project Structure

```
bus-booking/
├── src/
│   ├── app/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── auth/             # Authentication components
│   │   │   ├── dashboard/        # Dashboard components
│   │   │   ├── shared/           # Shared components (navbar, location selector)
│   │   │   └── welcome-page/     # Welcome page
│   │   ├── pages/                # Main page components
│   │   │   ├── book-ticket/      # Ticket booking page
│   │   │   ├── my-bookings/      # User bookings page
│   │   │   ├── search/           # Bus search page
│   │   │   └── search-result/    # Search results page
│   │   ├── model/                # Data models
│   │   ├── services/             # Application services
│   │   ├── app.config.ts         # Application configuration
│   │   ├── app.routes.ts         # Routing configuration
│   │   ├── app.html              # Main template
│   │   └── app.ts                # Main application component
│   ├── assets/                   # Static assets
│   ├── environments/             # Environment configurations
│   ├── styles.css                # Global styles
│   └── custom-theme.scss         # Custom theme styles
├── public/                       # Public assets
│   └── philippine_provinces_cities_municipalities_and_barangays_2019v2.json
├── angular.json                  # Angular configuration
├── package.json                  # Project dependencies
├── tsconfig.json                 # TypeScript configuration
├── .editorconfig                 # Editor configuration
├── .gitignore                    # Git ignore rules
└── README.md                     # This file
```
