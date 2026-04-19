import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SalutationComponent } from './salutation/salutation'; // ← Nouveau
import { Profil } from './profil/profil'; // ← Nouveau

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SalutationComponent,Profil], // ← OBLIGATOIRE
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
    titre = 'Mon Application Angular 20';
    description = 'Ma première application Angular !';
    annee = 2025;
    version = 'Angular v20';
    prenom: string = 'Khadija';
    noteMax: number = 20;
    estEtudiant: boolean = true;
} 
