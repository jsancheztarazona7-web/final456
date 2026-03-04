import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent } from '@ionic/angular/standalone';

interface Anime {
  id: number;
  nombre: string;
  imagen: string;
  genero: string;
  descripcion: string;
  votos: number;
  color: string;
  emoji: string;
}

interface Pregunta {
  id: number;
  texto: string;
  opciones: string[];
  seleccionada: string | null;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CommonModule, IonContent],
})
export class HomePage {

  // ── Estado de la app ──────────────────────────
  pantalla: 'inicio' | 'encuesta' | 'vote' | 'resultados' = 'inicio';
  pasoActual = 0;
  animeFavorito: Anime | null = null;
  encuestaCompletada = false;
  yaVoto = false;

  // ── Lista de animes ───────────────────────────
  animes: Anime[] = [
    { id: 1, nombre: 'Dragon Ball Z',    imagen: 'https://upload.wikimedia.org/wikipedia/en/a/a7/Dbz_logo.png',                            genero: 'Acción / Aventura', descripcion: 'La leyenda de los Saiyajin que protegen la Tierra.', votos: 142, color: '#f5a623', emoji: '🔥' },
    { id: 2, nombre: 'Naruto',           imagen: 'https://upload.wikimedia.org/wikipedia/en/9/94/NarutoPart1.jpg',                         genero: 'Acción / Ninja',    descripcion: 'Un ninja que sueña con ser el Hokage de su aldea.',  votos: 198, color: '#e8652a', emoji: '⚡' },
    { id: 3, nombre: 'Attack on Titan',  imagen: 'https://upload.wikimedia.org/wikipedia/en/d/d6/Shingeki_no_kyojin_anime_poster.jpg',     genero: 'Drama / Acción',    descripcion: 'La humanidad lucha por sobrevivir contra los titanes.', votos: 210, color: '#2c3e50', emoji: '⚔️' },
    { id: 4, nombre: 'One Piece',        imagen: 'https://upload.wikimedia.org/wikipedia/en/9/90/One_Piece%2C_Volume_61_Cover_%28Japanese%29.jpg', genero: 'Aventura',   descripcion: 'Luffy y su tripulación buscan el tesoro definitivo.',   votos: 175, color: '#e74c3c', emoji: '🏴‍☠️' },
    { id: 5, nombre: 'Death Note',       imagen: 'https://upload.wikimedia.org/wikipedia/en/5/5f/Death_Note_Vol_1_ch1_cover.jpg',          genero: 'Thriller / Misterio', descripcion: 'Un cuaderno que mata a quien se escribe en él.',      votos: 165, color: '#8e44ad', emoji: '📓' },
    { id: 6, nombre: 'Demon Slayer',     imagen: 'https://upload.wikimedia.org/wikipedia/en/5/52/Demon_Slayer_Kimetsu_no_Yaiba_manga_cover.png', genero: 'Acción / Sobrenatural', descripcion: 'Tanjiro busca la cura para su hermana demonizada.', votos: 189, color: '#e84393', emoji: '🗡️' },
  ];

  // ── Preguntas de la encuesta ──────────────────
  preguntas: Pregunta[] = [
    {
      id: 1,
      texto: '¿Con qué frecuencia ves anime?',
      opciones: ['Todos los días', 'Varios días a la semana', 'Fines de semana', 'Ocasionalmente'],
      seleccionada: null,
    },
    {
      id: 2,
      texto: '¿Qué género de anime prefieres?',
      opciones: ['Acción / Aventura', 'Romance / Drama', 'Terror / Misterio', 'Comedia'],
      seleccionada: null,
    },
    {
      id: 3,
      texto: '¿Qué valoras más en un anime?',
      opciones: ['Historia profunda', 'Animación épica', 'Personajes únicos', 'Combates increíbles'],
      seleccionada: null,
    },
    {
      id: 4,
      texto: '¿Prefieres animes largos o cortos?',
      opciones: ['Largos (500+ episodios)', 'Medios (100-200 eps)', 'Cortos (12-24 eps)', 'Me da igual'],
      seleccionada: null,
    },
    {
      id: 5,
      texto: '¿Ves anime con subtítulos o doblado?',
      opciones: ['Siempre subtítulos', 'Siempre doblado', 'Depende del anime', 'Ambos me van bien'],
      seleccionada: null,
    },
  ];

  // ── Getters ───────────────────────────────────
  get preguntaActual(): Pregunta {
    return this.preguntas[this.pasoActual];
  }

  get progreso(): number {
    return ((this.pasoActual + 1) / this.preguntas.length) * 100;
  }

  get animeTop(): Anime[] {
    return [...this.animes].sort((a, b) => b.votos - a.votos);
  }

  get totalVotos(): number {
    return this.animes.reduce((s, a) => s + a.votos, 0);
  }

  porcentaje(votos: number): number {
    return Math.round((votos / this.totalVotos) * 100);
  }

  // ── Navegación ────────────────────────────────
  iniciarEncuesta() { this.pantalla = 'encuesta'; this.pasoActual = 0; }

  seleccionarOpcion(opcion: string) {
    this.preguntas[this.pasoActual].seleccionada = opcion;
  }

  siguiente() {
    if (!this.preguntaActual.seleccionada) return;
    if (this.pasoActual < this.preguntas.length - 1) {
      this.pasoActual++;
    } else {
      this.encuestaCompletada = true;
      this.pantalla = 'vote';
    }
  }

  anterior() {
    if (this.pasoActual > 0) this.pasoActual--;
  }

  votarAnime(anime: Anime) {
    if (this.yaVoto) return;
    anime.votos++;
    this.animeFavorito = anime;
    this.yaVoto = true;
    setTimeout(() => { this.pantalla = 'resultados'; }, 800);
  }

  reiniciar() {
    this.preguntas.forEach(p => p.seleccionada = null);
    this.pasoActual = 0;
    this.encuestaCompletada = false;
    this.yaVoto = false;
    this.animeFavorito = null;
    this.pantalla = 'inicio';
  }
}