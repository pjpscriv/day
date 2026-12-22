# Day Visualizer

A simple web app that shows how much of the day is daytime and how much is nighttime. Change the date and location to see how day length varies depending on where and when in the world you are.

| Montréal in summer | Montréal in winter |
| :---: | :---: |
| ![Montréal on 5 July: 15h 33m of daylight](docs/summer.jpg) | ![Montréal on 25 December: 8h 42m of daylight](docs/winter.jpg) |

The clock face covers a full 24 hours, with solar noon and midnight marked and the day/night split at sunrise and sunset. A red dot shows the current local time at the chosen place.

The selected place and date are kept in the URL (`?placeId=…&time=YYYY-MM-DD`), so a view can be shared by copying the link.

Code by [Peter Scriven](https://pjpscriv.co.nz), design by [Celia McAlpine](https://celiamcalpine.notion.site/portfolio).

## Built with

- [Angular](https://angular.dev) 14, [Angular Material](https://material.angular.io) and [NgRx](https://ngrx.io)
- [SunCalc](https://github.com/mourner/suncalc) for sunrise, sunset and other sun times
- [Google Maps Platform](https://developers.google.com/maps) (Places API) for location search and time zones

## Running locally

1. Install dependencies:

   ```sh
   npm install
   ```

2. Create a `key.ts` file in the project root with a Google Maps Platform API key that has the Places API enabled. The file is gitignored.

   ```ts
   export const KEY = 'your-api-key';
   ```

3. Start the dev server and open <http://localhost:4200>:

   ```sh
   npm start
   ```

Run `npm run build` to make a production build in `dist/day`.

## Deployment

Pushing to `master` runs a [GitHub Actions workflow](.github/workflows) that builds the app, using the `GOOGLE_MAPS_PLATFORM_PROD_KEY` repository secret for `key.ts`, and deploys it to GitHub Pages.
