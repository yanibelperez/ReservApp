import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonIcon,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonSelect,
  IonSelectOption
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import { arrowBack } from 'ionicons/icons';
import { ReservasStorageService } from '../services/reservas-storage.service';

interface Restaurante {
  nombre: string;
  categoria: string;
  descripcion: string;
  direccion: string;
  calificacion: string;
  imagen: string;
}

@Component({
  selector: 'app-reservas',
  templateUrl: './reservas.page.html',
  styleUrls: ['./reservas.page.scss'],
  imports: [
    FormsModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonIcon,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonSelect,
    IonSelectOption
  ],
})
export class ReservasPage {

  restaurante = '';
  fecha = '';
  hora = '';
  personas: number | null = null;

  escalaImagen = 1;

  private puntos = new Map<number, { x: number; y: number }>();
  private distanciaInicial = 0;
  private escalaInicial = 1;

  restaurantes: Restaurante[] = [
    {
      nombre: 'La Bella Vita',
      categoria: 'Comida italiana',
      descripcion: 'Un restaurante acogedor donde puedes disfrutar de deliciosas pastas, pizzas y otros platos tradicionales italianos.',
      direccion: 'Zona Monumental, Santiago de los Caballeros',
      calificacion: '4.8',
      imagen: 'https://images.squarespace-cdn.com/content/v1/5d103903115de80001c61daf/1706265059682-3EQQCSN0D5601B898TEC/N_4kcypy.jpeg?format=2500w'
    },
    {
      nombre: 'Sabores del Campo',
      categoria: 'Comida criolla',
      descripcion: 'Un espacio ideal para disfrutar de los sabores tradicionales y los platos más representativos de nuestra cocina.',
      direccion: 'Los Jardines Metropolitanos, Santiago de los Caballeros',
      calificacion: '4.7',
      imagen: 'https://i.pinimg.com/736x/57/7b/f5/577bf552651a70eb7c19702758fc90d9.jpg'
    },
    {
      nombre: 'El Rincón Mexicano',
      categoria: 'Comida mexicana',
      descripcion: 'Disfruta de tacos, quesadillas y una variedad de platos inspirados en la gastronomía mexicana.',
      direccion: 'Avenida Estrella Sadhalá, Santiago de los Caballeros',
      calificacion: '4.6',
      imagen: 'https://lasalsaverdetaqueria.com/spillover/emailer2020/img/lasalsaverdetaqueria/tacos%20quesa%20torta%201.jpg'
    },
    {
      nombre: 'Sushi House',
      categoria: 'Comida japonesa',
      descripcion: 'Un lugar especial para disfrutar de sushi y otras opciones de la gastronomía japonesa.',
      direccion: 'Villa Olga, Santiago de los Caballeros',
      calificacion: '4.9',
      imagen: 'https://d3nrav7vo3lya8.cloudfront.net/profile_photos/sushi/100p.webp'
    },
    {
      nombre: 'Parrilla Central',
      categoria: 'Carnes y parrilladas',
      descripcion: 'El lugar perfecto para disfrutar de carnes a la parrilla y deliciosas parrilladas.',
      direccion: 'Avenida 27 de Febrero, Santiago de los Caballeros',
      calificacion: '4.5',
      imagen: 'https://images.unsplash.com/photo-1611171711791-b34fa42e9fc2?auto=format&fit=crop&w=1200&q=80'
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private reservasStorageService: ReservasStorageService
  ) {
    addIcons({
      arrowBack
    });

    this.route.queryParamMap.subscribe(params => {
      const nombre = params.get('restaurante');

      if (nombre && this.restaurantes.some(r => r.nombre === nombre)) {
        this.restaurante = nombre;
      } else {
        this.restaurante = '';
      }

      this.escalaImagen = 1;
    });
  }

  get restauranteSeleccionado(): Restaurante | undefined {
    return this.restaurantes.find(
      r => r.nombre === this.restaurante
    );
  }

  private calcularDistancia(): number {
    const posiciones = Array.from(this.puntos.values());

    if (posiciones.length < 2) {
      return 0;
    }

    const dx = posiciones[1].x - posiciones[0].x;
    const dy = posiciones[1].y - posiciones[0].y;

    return Math.sqrt(dx * dx + dy * dy);
  }

  iniciarZoom(event: PointerEvent) {
    if (event.pointerType === 'mouse') {
      return;
    }

    const elemento = event.currentTarget as HTMLElement;
    elemento.setPointerCapture(event.pointerId);

    this.puntos.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY
    });

    if (this.puntos.size === 2) {
      this.distanciaInicial = this.calcularDistancia();
      this.escalaInicial = this.escalaImagen;
    }
  }

  moverZoom(event: PointerEvent) {
    if (!this.puntos.has(event.pointerId)) {
      return;
    }

    this.puntos.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY
    });

    if (this.puntos.size === 2 && this.distanciaInicial > 0) {
      event.preventDefault();

      const distanciaActual = this.calcularDistancia();

      const nuevaEscala =
        this.escalaInicial *
        (distanciaActual / this.distanciaInicial);

      this.escalaImagen = Math.min(
        3,
        Math.max(1, nuevaEscala)
      );
    }
  }

  terminarZoom(event: PointerEvent) {
    this.puntos.delete(event.pointerId);

    if (this.puntos.size < 2) {
      this.distanciaInicial = 0;
    }
  }

  restablecerImagen() {
    this.escalaImagen = 1;
  }

  async guardarReserva() {
    if (
      !this.restaurante ||
      !this.fecha ||
      !this.hora ||
      !this.personas ||
      this.personas < 1
    ) {
      alert('Por favor, completa todos los campos.');
      return;
    }

    const nuevaReserva = {
      restaurante: this.restaurante,
      fecha: this.fecha,
      hora: this.hora,
      personas: this.personas,
      estado: 'Confirmada'
    };

    const conectado = await this.reservasStorageService.guardarReserva(nuevaReserva);

    localStorage.setItem(
      'ultimaReserva',
      JSON.stringify(nuevaReserva)
    );

    if (!conectado) {
      alert('Estás sin conexión, tus datos se guardarán localmente.');
    }

    this.router.navigateByUrl('/confirmacion');
  }
}
