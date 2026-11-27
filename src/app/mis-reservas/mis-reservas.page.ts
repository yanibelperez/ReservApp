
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
    private changeDetector: ChangeDetectorRef
  ) {}

  ionViewWillEnter() {
    this.cargarReservas();
  }

  cargarReservas() {
    const datosGuardados = localStorage.getItem('misReservas');

    try {
      this.reservas = datosGuardados
        ? JSON.parse(datosGuardados)
        : [];

      if (!Array.isArray(this.reservas)) {
        this.reservas = [];
      }

    } catch (error) {
      console.error('Error al cargar las reservas:', error);
      this.reservas = [];
    }

    this.changeDetector.detectChanges();
  }

  actualizarReservas(event: any) {
    this.cargarReservas();
    event.target.complete();
  }

  eliminarReserva(indice: number) {
    this.reservas.splice(indice, 1);

    localStorage.setItem(
      'misReservas',
      JSON.stringify(this.reservas)
    );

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
