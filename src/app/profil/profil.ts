import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  standalone: true,
  imports: [],
  templateUrl: './profil.html',
  styleUrl: './profil.css',
})
export class Profil {
  nom: string = 'Ouahbi';
  prenom: string = 'Khadija';
  email: string = 'khadijaouahbi19@gmail.com';
  niveau: string = 'ILISI1';
}
