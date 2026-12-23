import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Subject } from 'rxjs';
import { MS_PER_HOUR, MS_PER_MINUTE } from './day.consts';
import { hasSunriseAndSunset, SunTimesType } from './types/sunTimes.types';

@Component({
  selector: 'root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class AppComponent {
  public daylightTime$ = new Subject<string>();

  public onNewSunTimes(sunTimes: SunTimesType): void {
    if (!hasSunriseAndSunset(sunTimes)) {
      this.daylightTime$.next(!sunTimes.night ? '24h' : '0h');
    } else {
      const diff = sunTimes.sunset.getTime() - sunTimes.sunrise.getTime();
      const hours = Math.floor(diff / MS_PER_HOUR);
      let result = `${hours}h`;	
      const minutes = Math.floor((diff - (hours * MS_PER_HOUR)) / MS_PER_MINUTE);
      if (minutes > 0) {
        result += ` ${minutes}m`;
      }
      this.daylightTime$.next(result);
    }
  }
}
