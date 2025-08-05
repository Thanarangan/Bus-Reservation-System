# Bus Reservation Frontend

A modern React frontend for the Bus Reservation System that integrates seamlessly with the Spring Boot backend.

## Features

- 🚌 **Search Buses**: Find available buses between locations
- 🎫 **Book Tickets**: Reserve seats on selected buses
- 👤 **My Tickets**: Retrieve ticket information using User ID
- ❌ **Cancel Tickets**: Cancel existing bookings
- 🎨 **Modern UI**: Beautiful, responsive design with smooth animations
- 📱 **Mobile Friendly**: Works perfectly on all device sizes

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Spring Boot backend running on `http://localhost:8080`

## Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   Navigate to `http://localhost:5173` to view the application.

## Backend Integration

This frontend is designed to work with the Spring Boot backend that provides the following endpoints:

- `POST /home/search` - Search for buses
- `POST /home/book` - Book a ticket
- `POST /home/retrive` - Retrieve ticket information
- `POST /home/cancel` - Cancel a ticket

### Authentication

The frontend uses Basic Authentication with the credentials `user:password` as configured in the Spring Security setup.

## Project Structure

```
src/
├── components/
│   ├── HomePage.jsx          # Landing page with search
│   ├── SearchBuses.jsx       # Bus search and results
│   ├── BookTicket.jsx        # Ticket booking form
│   ├── MyTickets.jsx         # Ticket retrieval
│   └── CancelTicket.jsx      # Ticket cancellation
├── App.jsx                   # Main app with routing
├── App.css                   # App-specific styles
├── index.css                 # Global styles
└── main.jsx                  # App entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Technologies Used

- **React 19** - UI framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **React Hot Toast** - Toast notifications
- **Lucide React** - Icon library
- **Vite** - Build tool and dev server

## Usage Guide

### 1. Search for Buses
- Navigate to the home page or search page
- Enter departure and destination cities
- Click "Search Buses" to find available options

### 2. Book a Ticket
- From search results, click "Book Ticket" on your preferred bus
- Fill in passenger details and select a seat
- Submit to complete the booking

### 3. View Your Tickets
- Go to "My Tickets" page
- Enter your User ID (received after booking)
- View your ticket information

### 4. Cancel a Ticket
- Navigate to "Cancel Ticket" page
- Fill in all ticket details
- Confirm cancellation

## Styling

The application uses a modern, gradient-based design with:
- Purple-blue gradient theme
- Glassmorphism effects
- Responsive grid layouts
- Smooth hover animations
- Professional typography

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Troubleshooting

### Common Issues

1. **Backend Connection Error**
   - Ensure Spring Boot backend is running on port 8080
   - Check if the backend is accessible at `http://localhost:8080`

2. **CORS Issues**
   - The backend should have CORS configured to allow requests from `http://localhost:5173`

3. **Authentication Errors**
   - Verify that Basic Authentication is properly configured in the backend
   - Check if the credentials `user:password` are correct

### Development Tips

- Use browser developer tools to debug API calls
- Check the Network tab for request/response details
- Use React Developer Tools for component debugging

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is part of the Bus Reservation System.
