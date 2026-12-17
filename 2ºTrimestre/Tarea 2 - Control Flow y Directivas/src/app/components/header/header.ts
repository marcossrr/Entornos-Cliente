import { Component } from '@angular/core';


@Component({
  imports: [],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  public test: boolean = true;

  public onClick(valor: boolean): void {
    this.test = valor;
  }
}
