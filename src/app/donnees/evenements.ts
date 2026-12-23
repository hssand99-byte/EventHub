import { Categorie, Evenement } from '../modeles/evenement';
const e = (id: number, titre: string, categorie: Categorie, club: string, date: string,
  capacite: number, placesReservees: number, gratuit = true): Evenement => ({
  id, titre, categorie, club, date: new Date(date), capacite, placesReservees, gratuit,
  lieu: 'ISET Radès', description: `${titre}, organisé par le ${club}.`,
});
export const EVENEMENTS: Evenement[] = [
  e(1, 'Initiation Arduino', 'atelier', 'Club Robotique', '2027-01-15T14:00', 20, 5),
  e(2, 'Créer sa startup', 'conference', 'Club Entrepreneuriat', '2027-01-20T10:00', 100, 100),
  e(3, 'Tournoi de football', 'competition', 'Club Sport', '2027-02-05T09:00', 40, 39, false),
  e(4, 'Sortie à Zaghouan', 'sortie', 'Club Sport', '2027-03-10T08:00', 50, 47, false),
  e(5, 'Hackathon', 'competition', 'Club Informatique', '2027-02-20T09:00', 60, 12),
  e(6, 'Atelier Git', 'atelier', 'Club Informatique', '2026-11-15T14:00', 30, 22),
  e(7, 'IA et métiers', 'conference', 'Club Informatique', '2027-04-02T15:00', 80, 10),
  e(8, 'Visite d’entreprise', 'sortie', 'Club Entrepreneuriat', '2027-04-18T08:30', 25, 8),
];
