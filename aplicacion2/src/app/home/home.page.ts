import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent
} from '@ionic/angular/standalone';

export interface Story {
  id: number;
  autor: string;
  avatar: string;
  imagen: string;
  mensaje: string;
  tiempo: string;
  visto: boolean;
  color: string;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, IonHeader, IonToolbar, IonTitle, IonContent],
})
export class HomePage {

  historias: Story[] = [
    {
      id: 1,
      autor: 'María García',
      avatar: 'https://i.pravatar.cc/150?img=1',
      imagen: 'https://picsum.photos/seed/story1/400/700',
      mensaje: '¡Qué hermoso día en la playa! 🌊☀️',
      tiempo: 'Hace 5 min',
      visto: false,
      color: '#f093fb'
    },
    {
      id: 2,
      autor: 'Carlos López',
      avatar: 'https://i.pravatar.cc/150?img=3',
      imagen: 'https://picsum.photos/seed/story2/400/700',
      mensaje: 'Nuevo proyecto terminado 🚀💻',
      tiempo: 'Hace 20 min',
      visto: false,
      color: '#4facfe'
    },
    {
      id: 3,
      autor: 'Ana Martínez',
      avatar: 'https://i.pravatar.cc/150?img=5',
      imagen: 'https://picsum.photos/seed/story3/400/700',
      mensaje: 'Tarde de café y libros ☕📚',
      tiempo: 'Hace 1 hora',
      visto: true,
      color: '#43e97b'
    },
    {
      id: 4,
      autor: 'Pedro Ruiz',
      avatar: 'https://i.pravatar.cc/150?img=7',
      imagen: 'https://picsum.photos/seed/story4/400/700',
      mensaje: 'Entrenando duro hoy 💪🏋️',
      tiempo: 'Hace 2 horas',
      visto: true,
      color: '#f5576c'
    },
    {
      id: 5,
      autor: 'Laura Gómez',
      avatar: 'https://i.pravatar.cc/150?img=9',
      imagen: 'https://picsum.photos/seed/story5/400/700',
      mensaje: 'Viaje a las montañas 🏔️🌿',
      tiempo: 'Hace 3 horas',
      visto: false,
      color: '#667eea'
    },
  ];

  get noVistas() { return this.historias.filter(h => !h.visto); }
  get vistas()   { return this.historias.filter(h =>  h.visto); }

  marcarVisto(id: number) {
    const h = this.historias.find(h => h.id === id);
    if (h) h.visto = true;
  }
}
