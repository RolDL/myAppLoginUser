import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IonContent, IonItem, IonLabel, IonInput, IonButton} from '@ionic/angular/standalone';
import { Auth} from '../../services/auth';
import { AppHeaderComponent } from '../../components/app-header/app-header.component';


@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonContent, CommonModule, FormsModule, RouterModule, IonItem, IonLabel, IonInput, IonButton, AppHeaderComponent],
})
export class LoginPage implements OnInit {
  email: string = '';
  password: string = '';
  constructor(private auth: Auth) { }

  ngOnInit() {}

  onLogin() {
    const result = this.auth.login(this.email, this.password);

    if (result.success) {
      alert('Login successful');
    } else {
      alert('Invalid email or password');
    }
  }
}
