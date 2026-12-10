import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-main',
  styleUrl: './main.css',
  templateUrl: './main.html',
})
export class Main {

  public onMouseOver(event: MouseEvent): void {
    const text: HTMLElement = <HTMLElement>event.target;
    text.style.color = 'green';
  }

  public onMouseOut(event: MouseEvent): void {
    const text: HTMLElement = <HTMLElement>event.target;
    text.style.color = 'black';
  }

  public imgMouseOver(event: MouseEvent): void {
    const img: HTMLImageElement = <HTMLImageElement>event.target;
    img.src = "https://www.civitatis.com/f/espana/valencia/visita-guiada-ciudad-artes-589x392.jpg";
  }

  public imgMouseOut(event: MouseEvent): void {
    const img: HTMLImageElement = <HTMLImageElement>event.target;
    img.src = "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Ciutat_de_les_Arts_i_les_Ci%C3%A8ncies.jpg/330px-Ciutat_de_les_Arts_i_les_Ci%C3%A8ncies.jpg?utm_source=es.wikipedia.org&utm_campaign=parser&utm_content=thumbnail";
  }

  public menuOnLoad(): void {
    
    
  }


}


