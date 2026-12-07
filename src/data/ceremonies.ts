import luxuryRingsIvorySilkImg from '../assets/images/luxury_rings_ivory_silk_1796631595736.jpg';
import floralGoldOrnamentCrestImg from '../assets/images/floral_gold_ornament_crest_1796631596157.jpg';

export interface CeremonyEvent {
  id: string;
  time: string;
  isTimePending?: boolean;
  title: string;
  location: string;
  isLocationPending?: boolean;
  icsStart?: string;
  icsEnd?: string;
}

export interface CeremonyDay {
  id: string;
  dayNumber: string;
  dayName: string;
  dateLabel: string;
  shortLabel: string;
  isoDate: string;
  events: CeremonyEvent[];
}

export interface HonoredPerson {
  id: string;
  fullName: string;
  initials: string;
  roleLabel: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: 'stationery' | 'couple' | 'ceremony';
  isUserUploaded?: boolean;
}

export const WEDDING_META = {
  title: 'Programme des Cérémonies',
  familyTitle: 'Famille Panga',
  dateRangeLabel: 'Du 17 au 21 décembre 2026',
  startDateIso: '2026-12-17T15:00:00',
  endDateIso: '2026-12-21T23:59:59',
  blessingQuoteLine1:
    '« Qu’Allah bénisse ces belles unions, accorde aux mariés une vie remplie d’amour, de complicité et de Baraka.',
  blessingQuoteLine2:
    'Qu’il fasse de leurs foyers des havres de paix. Amine. »',
  /**
   * Remplacez cette valeur par le chemin de votre fichier audio (ex: "/audio/ceremonie.mp3")
   * pour diffuser une musique enregistrée. Si null, une mélodie acoustique douce
   * inspirée de la kora est générée localement à la demande du visiteur.
   */
  customAudioUrl: null as string | null,
};

export const HONORED_MARIES: HonoredPerson[] = [
  {
    id: 'ndeye-fatou',
    fullName: 'Ndeye Fatou Panga',
    initials: 'NF',
    roleLabel: 'À l’honneur',
  },
  {
    id: 'hachim',
    fullName: 'Hachim Panga',
    initials: 'HP',
    roleLabel: 'À l’honneur',
  },
  {
    id: 'lamine',
    fullName: 'Lamine Panga',
    initials: 'LP',
    roleLabel: 'À l’honneur',
  },
];

export const CEREMONY_DAYS: CeremonyDay[] = [
  {
    id: 'jeudi-17',
    dayNumber: '17',
    dayName: 'Jeudi',
    dateLabel: 'JEUDI 17 DÉCEMBRE 2026',
    shortLabel: 'Jeu 17 Déc',
    isoDate: '2026-12-17',
    events: [
      {
        id: 'hanna-ndeye-fatou',
        time: '15h00',
        title: 'Hanna N’deye Fatou',
        location: 'Centre aéré BCEAO',
        icsStart: '20261217T150000',
        icsEnd: '20261217T190000',
      },
    ],
  },
  {
    id: 'samedi-19',
    dayNumber: '19',
    dayName: 'Samedi',
    dateLabel: 'SAMEDI 19 DÉCEMBRE 2026',
    shortLabel: 'Sam 19 Déc',
    isoDate: '2026-12-19',
    events: [
      {
        id: 'hene-day',
        time: '13h00',
        title: 'Hene Day',
        location: 'Chez les jeunes mariés',
        icsStart: '20261219T130000',
        icsEnd: '20261219T153000',
      },
      {
        id: 'wayma-wayma',
        time: '16h00',
        title: 'Wayma Wayma',
        location: 'Lieu à préciser',
        isLocationPending: true,
        icsStart: '20261219T160000',
        icsEnd: '20261219T200000',
      },
    ],
  },
  {
    id: 'dimanche-20',
    dayNumber: '20',
    dayName: 'Dimanche',
    dateLabel: 'DIMANCHE 20 DÉCEMBRE 2026',
    shortLabel: 'Dim 20 Déc',
    isoDate: '2026-12-20',
    events: [
      {
        id: 'tirhaw-lamine-saida',
        time: '08h00',
        title: 'Tirhaw Lamine et Saida',
        location: 'Au Plateau',
        icsStart: '20261220T080000',
        icsEnd: '20261220T090000',
      },
      {
        id: 'tirhaw-ndeye-fatou',
        time: '09h00',
        title: 'Tirhaw Ndeye Fatou',
        location: 'Chez les jeunes mariés',
        icsStart: '20261220T090000',
        icsEnd: '20261220T120000',
      },
      {
        id: 'foyandi',
        time: 'Horaire à préciser',
        isTimePending: true,
        title: 'Foyandi',
        location: 'Chez les jeunes mariés',
      },
      {
        id: 'cortege',
        time: 'Horaire à préciser',
        isTimePending: true,
        title: 'Cortège',
        location: 'Lieu à préciser',
        isLocationPending: true,
      },
    ],
  },
  {
    id: 'lundi-21',
    dayNumber: '21',
    dayName: 'Lundi',
    dateLabel: 'LUNDI 21 DÉCEMBRE 2026',
    shortLabel: 'Lun 21 Déc',
    isoDate: '2026-12-21',
    events: [
      {
        id: 'roti',
        time: 'Horaire à préciser',
        isTimePending: true,
        title: 'Roti',
        location: 'Chez les jeunes mariés',
      },
    ],
  },
];

/**
 * Structure extensible : ajoutez ici les URLs de vos véritables photographies
 * (ex: '/photos/photo-1.jpg') pour les afficher automatiquement dans la galerie.
 */
export const INITIAL_GALLERY_ITEMS: GalleryPhoto[] = [
  {
    id: 'still-rings',
    src: luxuryRingsIvorySilkImg,
    title: 'Alliances & Soie Ivoire',
    caption: 'Symbole d’union — Programme des Cérémonies du 17 au 21 décembre 2026',
    category: 'stationery',
  },
  {
    id: 'still-crest',
    src: floralGoldOrnamentCrestImg,
    title: 'Papeterie & Ornements Dorés',
    caption: 'Célébration des unions de Ndeye Fatou, Hachim et Lamine Panga',
    category: 'stationery',
  },
];

export function buildWhatsAppShareUrl(pageUrl: string): string {
  const message = [
    '✨ *Programme des Cérémonies — Famille Panga* ✨',
    '',
    'Nous avons la joie de vous inviter à consulter le programme officiel des cérémonies de mariage de :',
    '• *Ndeye Fatou Panga*',
    '• *Hachim Panga*',
    '• *Lamine Panga*',
    '',
    '📅 *Du 17 au 21 décembre 2026*',
    '',
    `Découvrez les dates, horaires et lieux ici : ${pageUrl}`,
    '',
    'Qu’Allah bénisse ces belles unions. Amine.',
  ].join('\n');

  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export function buildProgramTextSummary(pageUrl: string): string {
  const lines = [
    'PROGRAMME DES CÉRÉMONIES — FAMILLE PANGA',
    'Ndeye Fatou Panga • Hachim Panga • Lamine Panga',
    'Du 17 au 21 décembre 2026',
    '',
  ];

  for (const day of CEREMONY_DAYS) {
    lines.push(day.dateLabel);
    for (const ev of day.events) {
      lines.push(`  • ${ev.time} — ${ev.title} (${ev.location})`);
    }
    lines.push('');
  }

  lines.push(`Lien du programme : ${pageUrl}`);
  return lines.join('\n');
}

export function downloadEventIcs(event: CeremonyEvent, day: CeremonyDay): void {
  if (!event.icsStart || !event.icsEnd) return;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Famille Panga//Programme des Ceremonies//FR',
    'BEGIN:VEVENT',
    `UID:${event.id}@panga-2026`,
    `DTSTAMP:20261201T120000Z`,
    `DTSTART:${event.icsStart}`,
    `DTEND:${event.icsEnd}`,
    `SUMMARY:${event.title} — Famille Panga`,
    `LOCATION:${event.location}`,
    `DESCRIPTION:Programme des Cérémonies (${day.dateLabel}) — Ndeye Fatou Panga, Hachim Panga et Lamine Panga.`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], {type: 'text/calendar;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
