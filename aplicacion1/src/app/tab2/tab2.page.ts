import { Component } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonIcon, IonList, IonItem, IonLabel, IonAvatar, IonButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { call, location, calendar, briefcase } from 'ionicons/icons';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonIcon, IonList, IonItem, IonLabel, IonAvatar, IonButton
  ],
})
export class Tab2Page {
  constructor() {
    addIcons({ call, location, calendar, briefcase });
  }
}
