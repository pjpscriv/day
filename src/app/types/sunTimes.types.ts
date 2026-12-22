import { MS_PER_DAY } from "../day.consts";
import * as SunCalc from "suncalc";
import { Place } from "./place.types";

export type SunTimesType = SunCalc.SunTimes;

export type SunTimesWithSunriseAndSunset = SunTimesType & { sunrise: Date, sunset: Date };

export type SunTimeDisplayData = {
  time: Date | null,
  position: string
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

export function dayLongerThanNight(sunTimes: SunTimesType): boolean {
  return hasSunriseAndSunset(sunTimes) && (sunTimes.sunset.getTime() - sunTimes.sunrise.getTime()) > (MS_PER_DAY / 2);
}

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
