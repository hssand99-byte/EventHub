import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Categorie } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';
import { dateFuture } from '../../validateurs/date-future';

@Component({ selector: 'app-nouvel-evenement', imports: [ReactiveFormsModule], templateUrl: './nouvel-evenement.html', styleUrl: './nouvel-evenement.css' })
export class NouvelEvenement {
  private readonly evenements = inject(Evenements);
  private readonly router = inject(Router);
  readonly form = inject(FormBuilder).nonNullable.group({
    titre: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(60)]],
    description: ['', [Validators.required, Validators.minLength(20)]],
    categorie: ['atelier' as Categorie, Validators.required],
    club: ['', Validators.required],
    lieu: ['', Validators.required],
    date: ['', [Validators.required, dateFuture]],
    capacite: [5, [Validators.required, Validators.min(5), Validators.pattern(/^\d+$/)]],
    gratuit: [true],
  });
  readonly champs = Object.keys(this.form.controls);
  publier() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    const id = this.evenements.ajouter({ ...v, date: new Date(v.date) });
    this.router.navigate(['/evenements', id]);
  }
}
