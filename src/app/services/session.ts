import { Injectable, computed, signal } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';

const COMPTES: (Utilisateur & { motDePasse: string })[] = [
  { email: 'etudiant@iset.tn', motDePasse: 'etudiant123', nom: 'Ali Étudiant', role: 'etudiant' },
  { email: 'club@iset.tn', motDePasse: 'club123', nom: 'Club Organisateur', role: 'organisateur' },
];

@Injectable({ providedIn: 'root' })
export class Session {
  private readonly _utilisateur = signal<Utilisateur | null>(null);
  readonly utilisateur = this._utilisateur.asReadonly();
  readonly connecte = computed(() => this.utilisateur() !== null);
  readonly role = computed(() => this.utilisateur()?.role);

  connecter(email: string, motDePasse: string): boolean {
    const c = COMPTES.find(c => c.email === email && c.motDePasse === motDePasse);
    if (c) this._utilisateur.set({ email: c.email, nom: c.nom, role: c.role });
    return !!c;
  }
  deconnecter() { this._utilisateur.set(null); }
}
