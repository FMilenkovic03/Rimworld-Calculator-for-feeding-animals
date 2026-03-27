// Données plantes RimWorld 1.5 / 1.6 vanilla
// nutHarvest = nutrition totale par récolte (1 plant mature)
// growDays   = jours de croissance à 100% fertilité (valeur de base du wiki)
// Source: https://rimworldwiki.com

const PLANTS = [
  {
    id: 'haygrass',
    name: 'Foin cultivé',
    emoji: '🌾',
    nutHarvest: 0.90,      // 18 hay × 0.05 nut = 0.90
    growDays: 7.0,         // wiki indique 7 jours (real time ~12.9 jours avec jour/nuit)
    desc: 'Meilleur rendement par case pour animaux',
    growsWild: false,
  },
  {
    id: 'corn',
    name: 'Maïs',
    emoji: '🌽',
    nutHarvest: 1.10,      // 22 corn × 0.05 nut
    growDays: 11.3,        // valeur plus précise
    desc: 'Haute densité nutritionnelle, croissance lente',
    growsWild: false,
  },
  {
    id: 'rice',
    name: 'Riz',
    emoji: '🍚',
    nutHarvest: 0.30,      // 6 rice × 0.05 nut
    growDays: 3.0,         // wiki ~3 jours base
    desc: 'Récolte très rapide, idéal en serre ou hydroponie',
    growsWild: false,
  },
  {
    id: 'potato',
    name: 'Pomme de terre',
    emoji: '🥔',
    nutHarvest: 0.55,      // 11 potatoes × 0.05 nut
    growDays: 5.8,
    desc: 'Polyvalent, bon ratio croissance/nutrition',
    growsWild: false,
  },
  {
    id: 'strawberry',
    name: 'Fraises',
    emoji: '🍓',
    nutHarvest: 0.40,      // 8 strawberries × 0.05 nut
    growDays: 4.6,
    desc: 'Pousse aussi à l\'état sauvage',
    growsWild: true,
  },
];