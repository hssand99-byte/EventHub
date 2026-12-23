import { Component, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Session } from '../../services/session';

@Component({ selector: 'app-connexion', imports: [ReactiveFormsModule], templateUrl: './connexion.html', styleUrl: './connexion.css' })
export class Connexion {
  readonly retour = input<string>();
  private readonly session = inject(Session);
  private readonly router = inject(Router);
  readonly echec = signal(false);
  readonly form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    motDePasse: new FormControl('', Validators.required),
  });
  valider() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const { email, motDePasse } = this.form.getRawValue();
    if (this.session.connecter(email!, motDePasse!)) this.router.navigateByUrl(this.retour() || '/evenements');
    else this.echec.set(true);
  }
}
