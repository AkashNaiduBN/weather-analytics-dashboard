Weather Analytics Dashboard

Overview

This project is a production quality weather analytics dashboard built using React and Redux Toolkit.
It displays real-time weather information, forecasts, and interactive analytics for multiple cities.

The application is structured to resemble an enterprise grade frontend system with clear separation of concerns, predictable state management, and performance aware data fetching.

Features

Dashboard

Displays current weather data for multiple cities
Shows temperature, weather condition icon, humidity, and wind speed
Supports manual refresh for near real time updates
Favorite cities can be pinned and persist across sessions

Detailed City View
Dedicated analytics page for each city
Hour-by-hour temperature visualization
5–7 day temperature trend
Wind speed visualization
Precipitation chart
Detailed environmental metrics including pressure, humidity, dew point, and UV index (when available)

Search and Favorites

API-based city search with autocomplete
Cities are added explicitly using an “Add to Dashboard” action
Invalid or unknown cities are never added to the dashboard
Favorite cities persist using local storage

Settings

Temperature unit toggle between Celsius and Fahrenheit

Data Visualization

Interactive charts built using Recharts
Tooltips enabled for better data inspection
Responsive layout that works on smaller screens

Technology Stack

React with Hooks
Redux Toolkit for centralized state management
Recharts for data visualization
OpenWeatherMap API

Bonus Features Implemented

Real-Time Data Handling
Weather data is refreshed on demand using manual refresh actions
Cached data is automatically invalidated after 60 seconds to ensure freshness

Caching

A lightweight in memory caching layer reduces redundant API calls
Cached responses are reused within a 60 second window to optimize performance
This approach helps respect API rate limits while maintaining responsive UI updates

Graceful Error Handling

Invalid cities are never persisted in the dashboard state
API failures are handled without breaking the user interface
Optional data such as UV index is displayed conditionally when available

Setup Instructions

1. Install Node.js version 18 or above
2. Extract the project folder
3. Open the folder in VS Code
4. Create a .env file in the root directory with the following content:
   REACT_APP_WEATHER_KEY=your_api_key_here
5. Open the terminal and run:
   npm install
6. Start the application:
   npm start

Architecture and Design Decisions

API logic is isolated in src/api to keep UI components free of networking concerns
Redux slices independently manage weather data, favorites, and user preferences
Pages are separated from reusable UI logic to improve maintainability
Caching ensures data freshness while minimizing unnecessary network requests

