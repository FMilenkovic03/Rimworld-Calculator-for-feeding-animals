// Données animaux RimWorld 1.5/1.6 vanilla
// hunger rate = valeur du wiki × facteur de conversion (repas/j ≈ 2.6)
// Source: https://rimworldwiki.com

const ANIMALS = [
  // Élevage
  { id: 'chicken',    name: 'Poulet',        emoji: '🐔', nutDay: 0.23, category: 'Élevage',  note: 'Œuf, plume' },
  { id: 'cow',        name: 'Vache',          emoji: '🐄', nutDay: 0.86, category: 'Élevage',  note: 'Lait, viande' },
  { id: 'pig',        name: 'Cochon',         emoji: '🐷', nutDay: 0.86, category: 'Élevage',  note: 'Viande' },
  { id: 'sheep',      name: 'Mouton',         emoji: '🐑', nutDay: 0.65, category: 'Élevage',  note: 'Laine, viande' },
  { id: 'horse',      name: 'Cheval',         emoji: '🐎', nutDay: 1.00, category: 'Élevage',  note: 'Monture, pack' },
  { id: 'donkey',     name: 'Âne',            emoji: '🫏', nutDay: 0.86, category: 'Élevage',  note: 'Pack animal' },
  { id: 'goat',       name: 'Chèvre',         emoji: '🐐', nutDay: 0.52, category: 'Élevage',  note: 'Lait, laine' },
  { id: 'turkey',     name: 'Dinde',          emoji: '🦃', nutDay: 0.36, category: 'Élevage',  note: 'Viande, plume' },
  { id: 'duck',       name: 'Canard',         emoji: '🦆', nutDay: 0.18, category: 'Élevage',  note: 'Œuf, plume' },
  { id: 'goose',      name: 'Oie',            emoji: '🪿', nutDay: 0.27, category: 'Élevage',  note: 'Plume, viande' },
  { id: 'rabbit',     name: 'Lapin',          emoji: '🐰', nutDay: 0.22, category: 'Élevage',  note: 'Fourrure, viande' },
  
  // Pack / transport (les plus utilisés)
  { id: 'dromedary',  name: 'Dromadaire',     emoji: '🐪', nutDay: 0.86, category: 'Pack',     note: 'Caravane' },
  { id: 'alpaca',     name: 'Alpaga',         emoji: '🦙', nutDay: 0.42, category: 'Pack',     note: 'Laine, pack' },
  { id: 'muffalo',    name: 'Muffalo',        emoji: '🦬', nutDay: 1.00, category: 'Pack',     note: 'Laine, lait, pack' },
  { id: 'yak',        name: 'Yak',            emoji: '🐂', nutDay: 0.86, category: 'Pack',     note: 'Lait, pack' },
  
  // Combat
  { id: 'bear',       name: 'Ours polaire',   emoji: '🐻‍❄️', nutDay: 1.60, category: 'Combat',   note: 'Tank, fourrure' },
  { id: 'grizzly',    name: 'Grizzly',        emoji: '🐻', nutDay: 1.55, category: 'Combat',   note: 'Tank, viande' },
  { id: 'wolf',       name: 'Loup',           emoji: '🐺', nutDay: 0.70, category: 'Combat',   note: 'Meute' },
  { id: 'cougar',     name: 'Cougar',         emoji: '🐆', nutDay: 0.80, category: 'Combat',   note: 'Rapide' },
  { id: 'thrumbo',    name: 'Thrumbo',        emoji: '🦏', nutDay: 2.30, category: 'Combat',   note: 'Élite, laine' },
  { id: 'elephant',   name: 'Éléphant',       emoji: '🐘', nutDay: 2.10, category: 'Combat',   note: 'Pack, combat' },
  
  // Pack / transport
  { id: 'dromedary',  name: 'Dromadaire',     emoji: '🐪', nutDay: 0.86, category: 'Pack',     note: 'Caravane' },
  { id: 'alpaca',     name: 'Alpaga',         emoji: '🦙', nutDay: 0.42, category: 'Pack',     note: 'Laine, pack' },
  { id: 'muffalo',    name: 'Muffalo',        emoji: '🦬', nutDay: 1.00, category: 'Pack',     note: 'Laine, lait, pack' },
  { id: 'yak',        name: 'Yak',            emoji: '🐂', nutDay: 0.95, category: 'Pack',     note: 'Lait, pack' },
];