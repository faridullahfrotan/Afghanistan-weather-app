
# Afghanistan Weather
![alt text](<Afghanistan Weather UI Showcase-1.png>)
### Weather insights for the provinces of Afghanistan

A responsive weather application built with **React** and **Tailwind
CSS**, designed to make weather information for Afghan provincial
capitals easy to explore.

[![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=20232A)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Build%20Tool-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind
CSS](https://img.shields.io/badge/Tailwind%20CSS-Styling-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Open-Meteo](https://img.shields.io/badge/Weather-Open--Meteo-2E7D32)](https://open-meteo.com/)
:::

------------------------------------------------------------------------

## Overview

**Afghanistan Weather** is a weather application that lets users search
for Afghan provinces and view weather information for their
corresponding provincial capitals.

The application retrieves forecast data from the [Open-Meteo
API](https://open-meteo.com/) using the latitude and longitude stored
for each location. Weather condition codes are translated into readable
descriptions, while loading and network-error states help communicate
the status of each request.

## Features

-   **Province search** --- find locations using supported Dari/Persian
    or English province names.
-   **Current weather** --- view current temperature and feels-like
    temperature.
-   **Weather conditions** --- display a human-readable description
    based on the returned weather code.
-   **Humidity and wind** --- view relative humidity and wind speed.
-   **Rain probability** --- display precipitation probability when the
    API response provides it.
-   **Next-day forecast** --- show the maximum precipitation probability
    forecast for the following day, when configured in the API request.
-   **Loading states** --- provide visual feedback while weather
    information is being requested.
-   **Network error handling** --- handle failed requests and
    unavailable connections.
-   **Responsive interface** --- adapt the layout to different screen
    sizes.

## Technology Stack

  -----------------------------------------------------------------------------------------------------------
  Technology                                                              Purpose
  ----------------------------------------------------------------------- -----------------------------------
  [React](https://react.dev/)                                             Component-based user interface

  [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)   Application logic

  [Tailwind CSS](https://tailwindcss.com/)                                Responsive styling

  [Vite](https://vite.dev/)                                               Development server and production
                                                                          build

  [React Icons](https://react-icons.github.io/react-icons/)               Interface icons

  [Open-Meteo](https://open-meteo.com/)                                   Weather and forecast data

  [Git](https://git-scm.com/) and [GitHub](https://github.com/)           Version control and source hosting

  [Vercel](https://vercel.com/)                                           Deployment and hosting
  -----------------------------------------------------------------------------------------------------------

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure the following tools are installed:

-   [Node.js](https://nodejs.org/) (LTS recommended)
-   npm (included with Node.js)
-   Git

### 1. Clone the repository

Replace `YOUR_USERNAME` with your GitHub username:

``` bash
git clone https://github.com/YOUR_USERNAME/afghanistan-weather-app.git
```

### 2. Open the project directory

``` bash
cd afghanistan-weather-app
```

### 3. Install dependencies

``` bash
npm install
```

### 4. Start the development server

``` bash
npm run dev
```

Open the local address printed in your terminal, usually:

``` text
http://localhost:5173
```

## Production Build

Create an optimized production build:

``` bash
npm run build
```

The generated files are placed in the `dist` directory.

To test the production build locally:

``` bash
npm run preview
```

## Weather Data

Weather data is provided by **Open-Meteo**. The application uses
geographic coordinates associated with Afghan provincial capitals to
request weather information.

Depending on the variables configured in the API request, the
application can retrieve:

-   Current temperature
-   Apparent temperature
-   Relative humidity
-   Weather condition code
-   Wind speed
-   Cloud cover and visibility
-   Hourly precipitation probability
-   Daily maximum precipitation probability

Official documentation: [Open-Meteo Forecast
API](https://open-meteo.com/en/docs).

### Weather condition codes

Weather condition codes are interpreted using the [WMO weather
interpretation codes](https://open-meteo.com/en/docs). These codes
represent conditions such as clear sky, cloudiness, fog, drizzle, rain,
snow, showers, and thunderstorms.

> **Forecast accuracy:** Weather information is model-based. It can
> differ from conditions observed at a specific location and from
> forecasts published by other weather providers. Local fog or rapidly
> changing conditions may not always be represented accurately by a
> forecast model.

## Project Structure

The exact structure may vary as the project develops. A typical Vite
application layout looks like this:

``` text
afghanistan-weather-app/
├── public/
│   └── assets/
├── src/
│   ├── components/
│   ├── ProvinceData.js
│   ├── Province.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Deployment on Vercel

The application can be deployed on [Vercel](https://vercel.com/).

1.  Push the project to a GitHub repository.

2.  Sign in to Vercel using your GitHub account.

3.  Select **Add New → Project**.

4.  Import the weather application's repository.

5.  Confirm the project settings:

      Setting            Value
      ------------------ -----------------
      Framework Preset   Vite
      Build Command      `npm run dev`
      Output Directory   `dist`
      Install Command    `npm install`

6.  Select **Deploy**.

After deployment, Vercel provides a public URL for the application. If
the GitHub repository is connected to Vercel, new commits pushed to the
configured branch can trigger automatic deployments.

### React Router configuration

If the application uses `BrowserRouter` and client-side routes, add a
`vercel.json` file in the project root so direct navigation and page
refreshes can be routed to the React application:

``` json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

## Git Ignore

Keep generated files and local-only configuration out of the repository.
A common `.gitignore` for this project is:

``` gitignore
node_modules/
dist/
.env
.env.local
```

Do not commit private credentials or secret environment variables. The
Open-Meteo endpoint used for public forecast requests does not require
an API key for its standard free access.

## Troubleshooting

  -----------------------------------------------------------------------
  Issue                               What to check
  ----------------------------------- -----------------------------------
  Weather data does not load          Check the internet connection and
                                      whether the Open-Meteo endpoint is
                                      reachable.

  `Failed to fetch`                   Check network restrictions, VPN or
                                      proxy settings, and the request
                                      URL.

  A location returns unexpected       Verify its latitude and longitude
  weather                             and remember that forecast models
                                      can differ from local observations.

  A route displays a 404 after        Check the Vercel rewrite
  refresh                             configuration for `BrowserRouter`.

  Build fails on Vercel               Review the deployment logs and
                                      confirm dependencies and build
                                      scripts in `package.json`.
  -----------------------------------------------------------------------

## Contributing

Suggestions, bug reports, and improvements are welcome.

1.  Fork the repository.

2.  Create a feature branch:

    ``` bash
    git checkout -b feature/your-feature-name
    ```

3.  Commit your changes:

    ``` bash
    git commit -m "Add your feature"
    ```

4.  Push the branch:

    ``` bash
    git push origin feature/your-feature-name
    ```

5.  Open a Pull Request.

## Acknowledgements

-   [Open-Meteo](https://open-meteo.com/) for providing weather forecast
    data.
-   The React, Vite, and Tailwind CSS communities for their excellent
    tools and documentation.

------------------------------------------------------------------------

**Afghanistan Weather**

*Built to make weather information for Afghanistan easier to access.*

