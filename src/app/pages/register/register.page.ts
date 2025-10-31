import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IonContent, IonItem, IonLabel, IonInput, IonButton} from '@ionic/angular/standalone';
import { Auth} from '../../services/auth';
import { AppHeaderComponent } from '../../components/app-header/app-header.component';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [IonContent, CommonModule, FormsModule, RouterModule, IonItem, IonLabel, IonInput, IonButton, AppHeaderComponent],
})
export class RegisterPage implements OnInit {

  email: string = '';
  password: string = '';

  constructor(private auth: Auth) { }

  ngOnInit() {}

  onRegister() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      alert('Email is not valid');
      return;
    }

    const passRegex = /^(?=.*[a-zA-Z])(?=.*[0-9]).{6,}$/;
    if (!passRegex.test(this.password)) {
      alert('Password must be at least 6 characters long and contain both letters and numbers');
      return;
    }
    const result = this.auth.register(this.email, this.password);
    alert(result.message);
  }
}
