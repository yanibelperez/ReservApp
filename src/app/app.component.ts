import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  IonApp,
  IonRouterOutlet,
  IonMenu,
  IonSplitPane,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonIcon,
  IonLabel,
  IonMenuToggle
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  homeOutline,
  calendarOutline,
  personOutline,
  logOutOutline,
  cloudOfflineOutline
} from 'ionicons/icons';

import { NetworkService } from './services/network.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [
    RouterLink,
    IonApp,
    IonRouterOutlet,
    IonMenu,
    IonSplitPane,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonIcon,
    IonLabel,
    IonMenuToggle
  ],
})
export class AppComponent {

  isConnected = true;

  constructor(private networkService: NetworkService) {
    addIcons({
      homeOutline,
      calendarOutline,
      personOutline,
      logOutOutline,
      cloudOfflineOutline
    });

    this.networkService.connectionStatus$.subscribe(status => {
      this.isConnected = status.connected;
    });

    this.networkService.startNetworkListener();
  }

}
