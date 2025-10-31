import { Component, Input } from '@angular/core';
import { OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-app-header',
  templateUrl: './app-header.component.html',
  styleUrls: ['./app-header.component.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, CommonModule],
})
export class AppHeaderComponent {
  @Input() title: string = 'App Header';
  
  constructor() { }

  ngOnInit() {}

}
