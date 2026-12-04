import { Component, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonMenuButton,
  IonContent,
  IonCard,
  IonCardContent,
  IonButton,
  IonFooter,
  IonList,
  IonItem,
  IonLabel,
  IonItemSliding,
  IonItemOptions,
  IonItemOption,
  IonRefresher,
  IonRefresherContent
} from '@ionic/angular';

import { ReservasStorageService } from '../services/reservas-storage.service';

@Component({
  selector: 'app-mis-reservas',
  templateUrl: './mis-reservas.page.html',
  styleUrls: ['./mis-reservas.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonMenuButton,
    IonContent,
    IonCard,
    IonCardContent,
    IonButton,
    IonFooter,
    IonList,
    IonItem,
    IonLabel,
    IonItemSliding,
    IonItemOptions,
    IonItemOption,
    IonRefresher,
    IonRefresherContent,
    RouterLink
  ],
})
export class MisReservasPage {

  reservas: any[] = [];

  indiceReservaMenu: number | null = null;

  private temporizadorPulsacion: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private changeDetector: ChangeDetectorRef,
    private reservasStorageService: ReservasStorageService
  ) {}

  async ionViewWillEnter() {
    await this.cargarReservas();
  }

  async cargarReservas() {
    try {
      this.reservas = await this.reservasStorageService.obtenerReservas();
    } catch (error) {
      this.reservas = [];
    }

    this.changeDetector.detectChanges();
  }

  async actualizarReservas(event: any) {
    await this.cargarReservas();
    event.target.complete();
  }

  async eliminarReserva(indice: number) {
    await this.reservasStorageService.eliminarReserva(indice);
    this.reservas = await this.reservasStorageService.obtenerReservas();

    this.indiceReservaMenu = null;

    this.changeDetector.detectChanges();
  }

  iniciarPulsacion(indice: number) {
    this.cancelarPulsacion();

    this.temporizadorPulsacion = setTimeout(() => {
      this.indiceReservaMenu = indice;
      this.temporizadorPulsacion = null;

      this.changeDetector.detectChanges();
    }, 650);
  }

  cancelarPulsacion() {
    if (this.temporizadorPulsacion !== null) {
      clearTimeout(this.temporizadorPulsacion);
      this.temporizadorPulsacion = null;
    }
  }

  get reservaSeleccionadaMenu(): any {
    if (this.indiceReservaMenu === null) {
      return null;
    }

    return this.reservas[this.indiceReservaMenu] || null;
  }

  cerrarMenuContextual() {
    this.indiceReservaMenu = null;
  }

  eliminarDesdeMenu() {
    if (this.indiceReservaMenu !== null) {
      this.eliminarReserva(this.indiceReservaMenu);
    }
  }
}
