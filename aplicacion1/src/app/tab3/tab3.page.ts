import { Component } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonIcon, IonList, IonItem, IonLabel, IonToggle,
  IonSelect, IonSelectOption, IonButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  personCircle, notifications, lockClosed, moon,
  text, helpCircle, informationCircle, logOut, chevronForward
} from 'ionicons/icons';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonIcon, IonList, IonItem, IonLabel, IonToggle,
    IonSelect, IonSelectOption, IonButton
  ],
})
export class Tab3Page {
  constructor() {
    addIcons({
      personCircle, notifications, lockClosed, moon,
      text, helpCircle, informationCircle, logOut, chevronForward
    });
  }
}