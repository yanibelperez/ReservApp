import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonMenuButton,
  IonContent,
  IonSearchbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonButton,
  IonFooter,
  IonList,
  IonFab,
  IonFabButton,
  IonIcon
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import { calendarOutline } from 'ionicons/icons';

interface Restaurante {
  nombre: string;
  categoria: string;
  calificacion: string;
  descripcion: string;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonMenuButton,
    IonContent,
    IonSearchbar,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonButton,
    IonFooter,
    IonList,
    IonFab,
    IonFabButton,
    IonIcon
  ],
})
export class HomePage {

  busqueda = '';

  restaurantes: Restaurante[] = [
    {
      nombre: 'La Bella Vita',
      categoria: 'Comida italiana',
      calificacion: '4.8',
      descripcion: 'Disfruta de deliciosos platos italianos.'
    },
    {
      nombre: 'Sabores del Campo',
      categoria: 'Comida criolla',
      calificacion: '4.7',
      descripcion: 'Saborea los platos tradicionales de nuestra cocina.'
    },
    {
      nombre: 'El Rincón Mexicano',
      categoria: 'Comida mexicana',
      calificacion: '4.6',
      descripcion: 'Descubre los sabores de la gastronomía mexicana.'
    },
    {
      nombre: 'Sushi House',
      categoria: 'Comida japonesa',
      calificacion: '4.9',
      descripcion: 'Una experiencia especial para los amantes de la comida japonesa.'
    },
    {
      nombre: 'Parrilla Central',
      categoria: 'Carnes y parrilladas',
      calificacion: '4.5',
      descripcion: 'Disfruta de deliciosas carnes y parrilladas.'
    }
  ];

  constructor() {
    addIcons({
      calendarOutline
    });
  }

  get restaurantesFiltrados(): Restaurante[] {
    const texto = this.busqueda.toLowerCase().trim();

    if (!texto) {
      return this.restaurantes;
    }

    return this.restaurantes.filter(restaurante =>
      restaurante.nombre.toLowerCase().includes(texto) ||
      restaurante.categoria.toLowerCase().includes(texto)
    );
  }

  buscarRestaurantes(event: any) {
    this.busqueda = event.detail.value || '';
  }
}
