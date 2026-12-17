import { NgClass, NgStyle } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  imports: [NgStyle, NgClass],
  selector: 'app-main',
  styleUrl: './main.css',
  templateUrl: './main.html',
})
export class Main {
  public fruits: { nombre: string; imagen: string }[] = [
    { nombre: 'Platanos', imagen: 'https://opcions.org/wp-content/uploads/elementor/thumbs/rodrigo-dos-reis-DkTuGvgPotA-unsplash-qbrgm58kns2gzbldv8ugsemj1uy625yunh8ol5b3ls.jpg' },
    { nombre: 'Kiwis', imagen: 'https://i.blogs.es/df8116/kiwis1/840_560.jpg' },
    { nombre: 'Manzanas', imagen: 'https://www.bmsupermercados.es/fotografias/noticias/bm-manzanas.jpg' },
    { nombre: 'Peras', imagen: 'https://farmaciaribera.es/blog/wp-content/uploads/2020/01/Beneficios-de-comer-peras-1024x680.jpg' }
  ]

  public verduras: { nombre: string; imagen: string }[] = [
    { nombre: 'Lechuga', imagen: 'https://www.lavanguardia.com/files/og_thumbnail/uploads/2021/03/05/60421be64918d.jpeg' },
    { nombre: 'Tomate', imagen: 'https://e00-elmundo.uecdn.es/assets/multimedia/imagenes/2024/03/07/17098165627875.jpg' },
    { nombre: 'Berenjena', imagen: 'https://estaticos-cdn.prensaiberica.es/clip/7d08691e-b082-4540-ad4f-51dc14f8d23b_16-9-aspect-ratio_default_0.jpg' },
    { nombre: 'Cebolla', imagen: 'https://imagenes.20minutos.es/files/image_1920_1080/uploads/imagenes/2023/10/02/morada-blanca-charlota-para-que-se-utiliza-cada-tipo-de-cebolla.jpeg' }
  ]; 

   function showModal(): void {
    [ngClass]="{}"
   }
}
