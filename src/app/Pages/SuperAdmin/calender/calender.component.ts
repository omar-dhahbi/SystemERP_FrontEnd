import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { CalendarOptions } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { JourFeriers } from 'src/app/Model/jour_feriers/jour-feriers';
import { User } from 'src/app/Model/users/user';
import { JourFeriersService } from 'src/app/Services/jour_feriers/jour-feriers.service';
import { UsersService } from 'src/app/Services/users/users.service';

import frLocale from '@fullcalendar/core/locales/fr';

@Component({
  selector: 'app-calender',
  templateUrl: './calender.component.html',
  styleUrls: ['./calender.component.css']
})
export class CalenderComponent implements OnInit {
  selectedCountry: any = null;
  showDropdown: boolean = false;
  user = new User();
  jourFerie = new JourFeriers();
  disabledDates: string[] = [];
  countries = [
    { name: 'Tunisie', img: '/assets/tunisie.png' },
    { name: 'Brésil', img: '/assets/bresil.png' }
  ];
  calendarEvents: any[] = [];

  calendarOptions: CalendarOptions = {
    plugins: [dayGridPlugin, interactionPlugin],
    locale: frLocale,

    initialView: 'dayGridMonth',
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: ''
    },
    dayCellContent: (arg) => {
      return {
        html: `<button style="background-color:#007bff; color:white; border:none; border-radius:4px; padding:2px 6px; cursor:pointer;">
                 ${arg.dayNumberText}
               </button>`
      };
    },
    dateClick: this.handleDateClick.bind(this),
    events: this.calendarEvents
  };

  constructor(
    private jourFeriersService: JourFeriersService,
    private snackBar: MatSnackBar,
    private usersService: UsersService,
    private router: Router
  ) { }

  ngOnInit() {

  }

  toggleDropdown() {
    this.showDropdown = !this.showDropdown;
  }

  selectCountry(country: any) {
    this.selectedCountry = country;
    this.showDropdown = false;
    this.loadFeriers();
  }

  loadFeriers(): void {
    if (this.selectedCountry) {
      this.jourFeriersService.getAllData(this.selectedCountry.name).subscribe(
        (data: any) => {
          this.calendarEvents = data.map((item: JourFeriers) => ({
            title: item.Title,
            start: item.date,
            allDay: true,
            backgroundColor: 'red',
            borderColor: 'red',
            textColor: 'white'
          }));
          this.disabledDates = data.map((item: JourFeriers) => item.date.toString());
          this.updateCalendarOptions();
        },
        (error) => {
          console.error(error);
        }
      );
    }
  }
  updateCalendarOptions() {
    this.calendarOptions = {
      ...this.calendarOptions,
      events: this.calendarEvents
    };
  }

  handleDateClick(arg: any): void {
    const clickedDate = arg.dateStr;

    if (this.disabledDates.includes(clickedDate)) {
      this.snackBar.open('Ce jour est déjà un jour férié.', '', { duration: 3000 });
      return;
    }
    const title = prompt(`Entrez le nom du jour férié pour le ${clickedDate} :`);
    if (title && this.selectedCountry?.name) {
      const newJourFerie = new JourFeriers();
      newJourFerie.Title = title;
      newJourFerie.date = clickedDate;
      newJourFerie.pays = this.selectedCountry.name;
      this.jourFeriersService.storeData(newJourFerie).subscribe(
        (res) => {
          this.snackBar.open('Jour férié enregistré', '', { duration: 3000 });
          this.disabledDates.push(clickedDate);
          this.calendarEvents = [
            ...this.calendarEvents,
            {
              title: title,
              start: clickedDate,
              allDay: true,
              backgroundColor: 'red',
              borderColor: 'red',
              textColor: 'white'
            }
          ];
          this.updateCalendarOptions();
        },
        (error) => {
          console.log(error);
        }
      );
    }
  }

  logout(): void {
    this.usersService.logout().subscribe(
      () => {
        localStorage.clear();
        this.usersService.loginstatussubject.next(false);
        this.router.navigate(['login']);
      }, (error) => {
        console.log(error)
      }
    )

  }
}
