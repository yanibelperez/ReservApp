import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonMenuButton,
  IonContent,
  IonCard,
  IonCardContent,
  IonButton,
  IonItem,
  IonLabel,
  IonInput,
  IonFooter,
  IonList,
  IonFab,
  IonFabButton,
  IonIcon
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import { calendarOutline } from 'ionicons/icons';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  imports: [
    FormsModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonMenuButton,
    IonContent,
    IonCard,
    IonCardContent,
    IonButton,
    IonItem,
    IonLabel,
    IonInput,
    IonFooter,
    IonList,
    IonFab,
    IonFabButton,
    IonIcon
  ],
})
export class PerfilPage {

  nombre = 'Usuario ReservApp';
  correo = 'usuario@reservapp.com';
  editando = false;

  constructor(private router: Router) {
    addIcons({ calendarOutline });
    this.cargarPerfil();
  }

  cargarPerfil() {
    const datos = localStorage.getItem('perfilReservApp');

    if (datos) {
      try {
        const perfil = JSON.parse(datos);
        this.nombre = perfil.nombre || this.nombre;
        this.correo = perfil.correo || this.correo;
      } catch {
        console.error('No se pudieron cargar los datos del perfil.');
      }
    }
  }

  guardarPerfil() {
    if (!this.nombre.trim() || !this.correo.trim()) {
      alert('Por favor, completa tu nombre y correo electrónico.');
      return;
    }

    const perfil = {
      nombre: this.nombre,
      correo: this.correo
    };

    localStorage.setItem(
      'perfilReservApp',
      JSON.stringify(perfil)
    );

    this.editando = false;
    alert('Tu perfil se actualizó correctamente.');
  }

  cancelarEdicion() {
    this.cargarPerfil();
    this.editando = false;
  }

  cerrarSesion() {
    this.router.navigateByUrl('/bienvenida');
  }
}
