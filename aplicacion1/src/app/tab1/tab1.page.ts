import { Component } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonIcon, IonList, IonItem, IonAvatar, IonLabel, IonBadge
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { statsChart, checkmarkCircle, time, star } from 'ionicons/icons';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonIcon, IonList, IonItem, IonAvatar, IonLabel, IonBadge
  ],
})
export class Tab1Page {
  constructor() {
    addIcons({ statsChart, checkmarkCircle, time, star });
  }
}