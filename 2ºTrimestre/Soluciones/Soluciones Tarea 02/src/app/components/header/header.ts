import { NgStyle } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  imports: [NgStyle],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  public kind: string = 'fruits';
  public photo: string =
    'url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKFDr2aQ6pUn1Qjx83adV97RdlWEH8nhM76g&s)';

  public onClick(type: number): void {
    if (type === 1) {
      this.kind = 'fruits';
      this.photo =
        'url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKFDr2aQ6pUn1Qjx83adV97RdlWEH8nhM76g&s)';
    } else {
      this.kind = 'vegetables';
      this.photo =
        'url(https://phantom-marca.unidadeditorial.es/f26736e71a6bfb79e3a2b0c631a1bf4e/resize/828/f/jpg/assets/multimedia/imagenes/2023/05/30/16854588843943.jpg)';
    }
  }
}
