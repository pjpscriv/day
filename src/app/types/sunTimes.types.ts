import * as SunCalc from "suncalc";
import { Place } from "./place.types";

export type SunTimesType = SunCalc.SunTimes;

export type SunTimesWithSunriseAndSunset = SunTimesType & { sunrise: Date, sunset: Date };

export type SunTimeDisplayData = {
  time: Date | null,
  position: string,
  dotPosition: string | null
}

export type SunTimeDisplayDataWithIcon = {
  time: Date,
  position: string,
  dotPosition: string
}

export type SunTimesDisplayData = {
  sunrise: SunTimeDisplayData,
  sunset: SunTimeDisplayData,
  solarNoon: SunTimeDisplayDataWithIcon,
  nadir: SunTimeDisplayDataWithIcon
}

// SunCalc returns null for events that don't happen on a given day (e.g. no sunset during polar day)
export function hasSunriseAndSunset(sunTimes: SunTimesType): sunTimes is SunTimesWithSunriseAndSunset {
  return !!sunTimes.sunrise && !!sunTimes.sunset;
}

export type SunBand = {
  name: 'day' | 'civil' | 'nautical' | 'astronomical',
  start: SunCalc.SunTimeName,
  end: SunCalc.SunTimeName,
  altitude: number
}

export type BandMask = {
  name: SunBand['name'],
  mask: string
}

export const SUN_BANDS: SunBand[] = [
  { name: 'day', start: 'sunrise', end: 'sunset', altitude: -0.833 },
  { name: 'civil', start: 'dawn', end: 'dusk', altitude: -6 },
  { name: 'nautical', start: 'nauticalDawn', end: 'nauticalDusk', altitude: -12 },
  { name: 'astronomical', start: 'nightEnd', end: 'night', altitude: -18 },
];

export function convertToPlaceTimes(sunTimes: SunTimesType, place: Place): SunTimesType {
  const offset = place.utcOffset - (new Date().getTimezoneOffset() * -1);
  const msOffset = offset * 60 * 1000;

  let newSunTimes = { ...sunTimes };
  for (const key in newSunTimes) {
    const value = newSunTimes[key];
    if (value instanceof Date) {
      newSunTimes[key] = new Date(value.getTime() + msOffset);
    }
  }

  return newSunTimes;
}
