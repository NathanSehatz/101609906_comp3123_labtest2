
# Atmosphere - Weather Dashboard

## COMP3123 Lab Test 2

**Student:** Nathan Sehatzadeh  
**Student ID:** 101609906

## Project Description

Atmosphere is a React weather application that retrieves real-time weather information from the OpenWeatherMap API. Users can search for cities around the world and view current weather conditions through a responsive dashboard.

## Links

- [GitHub Repository](https://github.com/NathanSehatz/101609906_comp3123_labtest2)
- [Live Application](https://101609906-comp3123-labtest2.vercel.app)

## Technologies Used

- React
- Vite
- JavaScript
- CSS
- Axios
- RxJS
- OpenWeatherMap API
- Postman
- Vercel

## Features

- Real-time weather data
- Dynamic city search
- Current temperature and feels-like temperature
- Minimum and maximum temperatures
- Dynamic weather icons
- Humidity and atmospheric pressure
- Wind speed and direction
- Visibility and cloud cover
- Local date, sunrise and sunset
- Geographic coordinates
- Loading states and error handling
- Responsive dashboard layout

## React Implementation

The application uses useState to manage application state and useEffect to retrieve weather data when the selected city changes. Props are used to pass data between React components.

Axios handles HTTP requests, while RxJS observables manage the asynchronous weather data retrieval.

## API Information

The application uses the OpenWeatherMap Current Weather API.

Endpoint:

`https://api.openweathermap.org/data/2.5/weather`

Query parameters:

- q: City name
- appid: API key
- units: metric

Temperatures are displayed in Celsius and wind speed is converted to kilometres per hour.

## Local Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/NathanSehatz/101609906_comp3123_labtest2.git
   ```

2. Navigate to the project directory:

   ```bash
   cd 101609906_comp3123_labtest2
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env.local` file in the project root:

   ```env
   VITE_WEATHER_API_KEY=your_api_key_here
   ```

5. Start the application:

   ```bash
   npm run dev
   ```

6. Open the localhost URL displayed in the terminal.

## Application Screenshots

### Toronto Weather

The default dashboard displays current weather conditions for Toronto.

![Toronto Weather](screenshots/Toronto.png)

### Tokyo Weather

Searching for Tokyo updates the location, weather conditions, icon and local date.

![Tokyo Weather](screenshots/Tokyo.png)

### Sydney Weather

The dashboard displays weather information for Sydney, demonstrating international city search.

![Sydney Weather](screenshots/Sydney.png)

### Invalid City

An appropriate error message is displayed when a city cannot be found.

![Invalid City](screenshots/Invalid.png)

## Postman API Testing

### Toronto - 200 OK

![Toronto API Response](screenshots/postman_toronto.png)

### Tokyo - 200 OK

![Tokyo API Response](screenshots/postman_tokyo.png)

### Sydney - 200 OK

![Sydney API Response](screenshots/postman_sydney.png)

### Invalid City - 404 Not Found

![Invalid City API Response](screenshots/postman_invalid.png)

## Testing Results

| Test | Result |
| --- | --- |
| Default Toronto weather | Passed |
| Tokyo city search | Passed |
| Sydney city search | Passed |
| Invalid city error handling | Passed |
| Postman successful API requests | Passed |
| Postman invalid city request | Passed |
| Production build | Passed |
| ESLint | Passed |
| Vercel deployment | Passed |
| Deployed application search | Passed |

## Deployment

The application is deployed on Vercel using the GitHub repository and the main branch.

### Successful Production Deployment

![Vercel Deployment](screenshots/vercel_deployment.png)

### Live Application

![Live Application](screenshots/vercel_live_app.png)

## Notes

- Weather information changes in real time.
- Dates and sunrise and sunset times are adjusted using the city's timezone offset.
- Toronto is the default city.
- An OpenWeatherMap API key is required for local setup.
- The local environment file is excluded from Git.
- The frontend-only implementation exposes the API key to browser requests.
