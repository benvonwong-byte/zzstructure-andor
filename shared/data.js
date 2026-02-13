/* ═══════════════════════════════════════════════════════════
   STAR WARS UNIVERSE — ZZStructure Dataset
   Expanded across the full saga with focus on Andor
   ═══════════════════════════════════════════════════════════ */

const ZZ_DIMENSIONS = [
  { id: 'command',  label: 'Command',  color: '#ff6b6b', desc: 'Military and organizational hierarchy' },
  { id: 'bond',     label: 'Bond',     color: '#48dbfb', desc: 'Personal connections — family, romance, friendship' },
  { id: 'locale',   label: 'Locale',   color: '#1dd1a1', desc: 'Co-located at the same place' },
  { id: 'rivalry',  label: 'Rivalry',  color: '#feca57', desc: 'Adversarial and antagonistic connections' },
  { id: 'lineage',  label: 'Lineage',  color: '#c56cf0', desc: 'Force tradition — master and apprentice' },
  { id: 'mission',  label: 'Mission',  color: '#ff6b9d', desc: 'Temporary mission or operation teams' },
];

const ZZ_TIMELINE = [
  { time: 0,  label: 'The Phantom Menace',       year: '32 BBY',  desc: 'The Sith reveal themselves as Qui-Gon Jinn discovers Anakin Skywalker on Tatooine' },
  { time: 1,  label: 'Attack of the Clones',     year: '22 BBY',  desc: 'The Clone Wars erupt as Separatist forces clash with the Republic on Geonosis' },
  { time: 2,  label: 'The Clone Wars',           year: '20 BBY',  desc: 'The galaxy is engulfed in war between the Republic and the Separatist Alliance' },
  { time: 3,  label: 'Revenge of the Sith',      year: '19 BBY',  desc: 'Order 66 destroys the Jedi; Anakin becomes Darth Vader; the Empire rises' },
  { time: 4,  label: 'Imperial Consolidation',   year: '14 BBY',  desc: 'The Empire tightens its grip as resistance cells begin to form in secret' },
  { time: 5,  label: 'Age of Rebellion',          year: '5 BBY',   desc: 'Cassian Andor is recruited by Luthen Rael; the seeds of organized rebellion are planted' },
  { time: 6,  label: 'Rogue One',                year: '0 BBY',   desc: 'Jyn Erso and Cassian Andor lead a desperate mission to steal the Death Star plans' },
  { time: 7,  label: 'A New Hope',               year: '0 ABY',   desc: 'Luke Skywalker joins the Rebellion and destroys the first Death Star' },
  { time: 8,  label: 'The Empire Strikes Back',  year: '3 ABY',   desc: 'Vader hunts the rebels; Luke trains with Yoda; Han is frozen in carbonite' },
  { time: 9,  label: 'Return of the Jedi',       year: '4 ABY',   desc: 'The Alliance defeats the Empire at Endor; Vader is redeemed; the Emperor falls' },
  { time: 10, label: 'New Republic',             year: '5 ABY',   desc: 'The New Republic is established as the remnants of the Empire scatter' },
  { time: 11, label: 'The Mandalorian',          year: '9 ABY',   desc: 'Din Djarin protects Grogu while navigating the lawless outer rim' },
  { time: 12, label: 'The Force Awakens',        year: '34 ABY',  desc: 'The First Order rises; Rey discovers the Force; Han Solo falls' },
  { time: 13, label: 'The Last Jedi',            year: '34 ABY',  desc: 'Luke confronts his legacy; the Resistance survives against impossible odds' },
  { time: 14, label: 'Rise of Skywalker',        year: '35 ABY',  desc: 'Palpatine returns; Rey confronts her lineage; the galaxy rises up' },
];

const ZZ_LOCATIONS = {
  'coruscant':  'Coruscant',
  'naboo':      'Naboo',
  'tatooine':   'Tatooine',
  'kamino':     'Kamino',
  'geonosis':   'Geonosis',
  'kashyyyk':   'Kashyyyk',
  'mustafar':   'Mustafar',
  'dagobah':    'Dagobah',
  'ferrix':     'Ferrix',
  'aldhani':    'Aldhani',
  'scarif':     'Scarif',
  'jedha':      'Jedha',
  'yavin':      'Yavin 4',
  'hoth':       'Hoth',
  'bespin':     'Bespin',
  'endor':      'Endor',
  'death-star': 'Death Star',
  'jakku':      'Jakku',
  'takodana':   'Takodana',
  'ahch-to':    'Ahch-To',
  'crait':      'Crait',
  'exegol':     'Exegol',
  'mandalore':  'Mandalore',
  'nevarro':    'Nevarro',
  'starkiller': 'Starkiller Base',
  'd-qar':      'D\'Qar',
  'narkina5':   'Narkina 5',
  'niamos':     'Niamos',
  'morlana':    'Morlana One',
  'various':    'Various / Classified',
  'space':      'Deep Space',
  'lothal':     'Lothal',
};

const ZZ_FACTION_COLORS = {
  'jedi':            '#2ecc71',
  'republic':        '#3498db',
  'separatist':      '#e67e22',
  'sith':            '#c0392b',
  'empire':          '#e74c3c',
  'empire-isb':      '#ff6b6b',
  'rebel-network':   '#4ecdc4',
  'rebel-alliance':  '#2ecc71',
  'new-republic':    '#3498db',
  'partisans':       '#f0932b',
  'independent':     '#95a5a6',
  'bounty-hunter':   '#d35400',
  'mandalorian':     '#2c3e50',
  'resistance':      '#e056a0',
  'first-order':     '#c0392b',
  'criminal':        '#7f8c8d',
  'civilian':        '#b2bec3',
  'prisoner':        '#636e72',
  'senate':          '#a29bfe',
  'kenari-tribe':    '#6ab04c',
  'banking':         '#dfe6e9',
  'pre-mor':         '#e17055',
};

const ZZ_FACTION_LABELS = {
  'jedi':            'Jedi Order',
  'republic':        'Galactic Republic',
  'separatist':      'Separatist Alliance',
  'sith':            'Sith',
  'empire':          'Galactic Empire',
  'empire-isb':      'Imperial Security Bureau',
  'rebel-network':   'Rebel Network',
  'rebel-alliance':  'Rebel Alliance',
  'new-republic':    'New Republic',
  'partisans':       'Partisans',
  'independent':     'Independent',
  'bounty-hunter':   'Bounty Hunter',
  'mandalorian':     'Mandalorian',
  'resistance':      'Resistance',
  'first-order':     'First Order',
  'criminal':        'Criminal Underworld',
  'civilian':        'Civilian',
  'prisoner':        'Prisoner',
  'senate':          'Imperial Senate',
  'kenari-tribe':    'Kenari Tribe',
  'banking':         'Banking Clan',
  'pre-mor':         'Pre-Mor Authority',
};

const ZZ_CHARACTERS = [
  // ── PREQUEL ERA ──
  { id: 'anakin', name: 'Anakin Skywalker', subtitle: 'The Chosen One / Darth Vader', states: {
    0: { location: 'tatooine', faction: 'independent', active: true },
    1: { location: 'geonosis', faction: 'jedi', active: true },
    2: { location: 'various', faction: 'jedi', active: true },
    3: { location: 'coruscant', faction: 'sith', active: true },
    4: { location: 'various', faction: 'empire', active: true },
    5: { location: 'various', faction: 'empire', active: true },
    6: { location: 'death-star', faction: 'empire', active: true },
    7: { location: 'death-star', faction: 'empire', active: true },
    8: { location: 'various', faction: 'empire', active: true },
    9: { location: 'endor', faction: 'empire', active: true },
  }},
  { id: 'obi-wan', name: 'Obi-Wan Kenobi', subtitle: 'Jedi Master / General', states: {
    0: { location: 'naboo', faction: 'jedi', active: true },
    1: { location: 'kamino', faction: 'jedi', active: true },
    2: { location: 'various', faction: 'jedi', active: true },
    3: { location: 'mustafar', faction: 'jedi', active: true },
    4: { location: 'tatooine', faction: 'independent', active: true },
    5: { location: 'tatooine', faction: 'independent', active: true },
  }},
  { id: 'padme', name: 'Padmé Amidala', subtitle: 'Queen & Senator of Naboo', states: {
    0: { location: 'naboo', faction: 'republic', active: true },
    1: { location: 'geonosis', faction: 'republic', active: true },
    2: { location: 'coruscant', faction: 'republic', active: true },
    3: { location: 'coruscant', faction: 'republic', active: true },
  }},
  { id: 'palpatine', name: 'Palpatine', subtitle: 'Emperor / Darth Sidious', states: {
    0: { location: 'coruscant', faction: 'sith', active: true },
    1: { location: 'coruscant', faction: 'sith', active: true },
    2: { location: 'coruscant', faction: 'sith', active: true },
    3: { location: 'coruscant', faction: 'sith', active: true },
    4: { location: 'coruscant', faction: 'empire', active: true },
    5: { location: 'coruscant', faction: 'empire', active: true },
    7: { location: 'death-star', faction: 'empire', active: true },
    8: { location: 'coruscant', faction: 'empire', active: true },
    9: { location: 'endor', faction: 'sith', active: true },
    14: { location: 'exegol', faction: 'sith', active: true },
  }},
  { id: 'yoda', name: 'Yoda', subtitle: 'Grand Master of the Jedi Order', states: {
    0: { location: 'coruscant', faction: 'jedi', active: true },
    1: { location: 'geonosis', faction: 'jedi', active: true },
    2: { location: 'kashyyyk', faction: 'jedi', active: true },
    3: { location: 'dagobah', faction: 'jedi', active: true },
    4: { location: 'dagobah', faction: 'jedi', active: true },
    5: { location: 'dagobah', faction: 'jedi', active: true },
    8: { location: 'dagobah', faction: 'jedi', active: true },
  }},
  { id: 'mace-windu', name: 'Mace Windu', subtitle: 'Jedi Master / Council Member', states: {
    0: { location: 'coruscant', faction: 'jedi', active: true },
    1: { location: 'geonosis', faction: 'jedi', active: true },
    2: { location: 'coruscant', faction: 'jedi', active: true },
    3: { location: 'coruscant', faction: 'jedi', active: true },
  }},
  { id: 'qui-gon', name: 'Qui-Gon Jinn', subtitle: 'Jedi Master / Maverick', states: {
    0: { location: 'naboo', faction: 'jedi', active: true },
  }},
  { id: 'dooku', name: 'Count Dooku', subtitle: 'Sith Lord / Separatist Leader', states: {
    1: { location: 'geonosis', faction: 'separatist', active: true },
    2: { location: 'various', faction: 'separatist', active: true },
    3: { location: 'coruscant', faction: 'separatist', active: true },
  }},

  // ── ANDOR / REBELLION ERA ──
  { id: 'cassian', name: 'Cassian Andor', subtitle: 'Fulcra / Rebel Intelligence', states: {
    5: { location: 'ferrix', faction: 'rebel-network', active: true },
    6: { location: 'scarif', faction: 'rebel-alliance', active: true },
  }},
  { id: 'luthen', name: 'Luthen Rael', subtitle: 'Rebel Spymaster / Antiquities Dealer', states: {
    5: { location: 'coruscant', faction: 'rebel-network', active: true },
  }},
  { id: 'mon-mothma', name: 'Mon Mothma', subtitle: 'Senator / Rebel Leader', states: {
    5: { location: 'coruscant', faction: 'rebel-network', active: true },
    6: { location: 'yavin', faction: 'rebel-alliance', active: true },
    7: { location: 'yavin', faction: 'rebel-alliance', active: true },
    8: { location: 'various', faction: 'rebel-alliance', active: true },
    9: { location: 'various', faction: 'rebel-alliance', active: true },
    10: { location: 'coruscant', faction: 'new-republic', active: true },
  }},
  { id: 'syril', name: 'Syril Karn', subtitle: 'Deputy Inspector / Obsessive Pursuer', states: {
    5: { location: 'coruscant', faction: 'empire-isb', active: true },
  }},
  { id: 'dedra', name: 'Dedra Meero', subtitle: 'ISB Supervisor / Intelligence Analyst', states: {
    5: { location: 'coruscant', faction: 'empire-isb', active: true },
  }},
  { id: 'saw', name: 'Saw Gerrera', subtitle: 'Partisan Leader / Extremist Rebel', states: {
    2: { location: 'various', faction: 'republic', active: true },
    5: { location: 'jedha', faction: 'partisans', active: true },
    6: { location: 'jedha', faction: 'partisans', active: true },
  }},

  // ── ROGUE ONE ──
  { id: 'jyn', name: 'Jyn Erso', subtitle: 'Rebel Sergeant / Rogue One Leader', states: {
    6: { location: 'scarif', faction: 'rebel-alliance', active: true },
  }},
  { id: 'k2so', name: 'K-2SO', subtitle: 'Reprogrammed Imperial Security Droid', states: {
    6: { location: 'scarif', faction: 'rebel-alliance', active: true },
  }},
  { id: 'chirrut', name: 'Chirrut Îmwe', subtitle: 'Guardian of the Whills', states: {
    6: { location: 'jedha', faction: 'independent', active: true },
  }},
  { id: 'baze', name: 'Baze Malbus', subtitle: 'Assassin / Chirrut\'s Protector', states: {
    6: { location: 'jedha', faction: 'independent', active: true },
  }},

  // ── ORIGINAL TRILOGY ──
  { id: 'luke', name: 'Luke Skywalker', subtitle: 'Jedi Knight / Farm Boy', states: {
    7: { location: 'tatooine', faction: 'rebel-alliance', active: true },
    8: { location: 'dagobah', faction: 'rebel-alliance', active: true },
    9: { location: 'endor', faction: 'rebel-alliance', active: true },
    10: { location: 'various', faction: 'jedi', active: true },
    11: { location: 'various', faction: 'jedi', active: true },
    13: { location: 'ahch-to', faction: 'independent', active: true },
  }},
  { id: 'leia', name: 'Leia Organa', subtitle: 'Princess / General', states: {
    7: { location: 'yavin', faction: 'rebel-alliance', active: true },
    8: { location: 'hoth', faction: 'rebel-alliance', active: true },
    9: { location: 'endor', faction: 'rebel-alliance', active: true },
    10: { location: 'various', faction: 'new-republic', active: true },
    11: { location: 'various', faction: 'new-republic', active: true },
    12: { location: 'd-qar', faction: 'resistance', active: true },
    13: { location: 'crait', faction: 'resistance', active: true },
    14: { location: 'various', faction: 'resistance', active: true },
  }},
  { id: 'han', name: 'Han Solo', subtitle: 'Smuggler / Rebel General', states: {
    7: { location: 'tatooine', faction: 'independent', active: true },
    8: { location: 'hoth', faction: 'rebel-alliance', active: true },
    9: { location: 'endor', faction: 'rebel-alliance', active: true },
    10: { location: 'various', faction: 'new-republic', active: true },
    12: { location: 'takodana', faction: 'independent', active: true },
  }},
  { id: 'chewie', name: 'Chewbacca', subtitle: 'Wookiee Co-Pilot / Loyal Warrior', states: {
    2: { location: 'kashyyyk', faction: 'republic', active: true },
    7: { location: 'tatooine', faction: 'rebel-alliance', active: true },
    8: { location: 'hoth', faction: 'rebel-alliance', active: true },
    9: { location: 'endor', faction: 'rebel-alliance', active: true },
    10: { location: 'various', faction: 'new-republic', active: true },
    12: { location: 'takodana', faction: 'resistance', active: true },
    13: { location: 'ahch-to', faction: 'resistance', active: true },
    14: { location: 'various', faction: 'resistance', active: true },
  }},
  { id: 'lando', name: 'Lando Calrissian', subtitle: 'Baron Administrator / Rebel General', states: {
    8: { location: 'bespin', faction: 'independent', active: true },
    9: { location: 'endor', faction: 'rebel-alliance', active: true },
    14: { location: 'exegol', faction: 'resistance', active: true },
  }},
  { id: 'r2d2', name: 'R2-D2', subtitle: 'Astromech Droid / Secret Keeper', states: {
    0: { location: 'naboo', faction: 'republic', active: true },
    1: { location: 'geonosis', faction: 'republic', active: true },
    2: { location: 'various', faction: 'republic', active: true },
    3: { location: 'coruscant', faction: 'republic', active: true },
    7: { location: 'tatooine', faction: 'rebel-alliance', active: true },
    8: { location: 'dagobah', faction: 'rebel-alliance', active: true },
    9: { location: 'endor', faction: 'rebel-alliance', active: true },
    14: { location: 'various', faction: 'resistance', active: true },
  }},
  { id: 'c3po', name: 'C-3PO', subtitle: 'Protocol Droid / Worrier', states: {
    1: { location: 'geonosis', faction: 'republic', active: true },
    2: { location: 'coruscant', faction: 'republic', active: true },
    3: { location: 'coruscant', faction: 'republic', active: true },
    7: { location: 'tatooine', faction: 'rebel-alliance', active: true },
    8: { location: 'hoth', faction: 'rebel-alliance', active: true },
    9: { location: 'endor', faction: 'rebel-alliance', active: true },
    12: { location: 'd-qar', faction: 'resistance', active: true },
    14: { location: 'various', faction: 'resistance', active: true },
  }},
  { id: 'boba-fett', name: 'Boba Fett', subtitle: 'Bounty Hunter / Crime Lord', states: {
    1: { location: 'geonosis', faction: 'independent', active: true },
    8: { location: 'bespin', faction: 'bounty-hunter', active: true },
    9: { location: 'tatooine', faction: 'bounty-hunter', active: true },
    11: { location: 'tatooine', faction: 'criminal', active: true },
  }},
  { id: 'tarkin', name: 'Grand Moff Tarkin', subtitle: 'Imperial Governor / Death Star Commander', states: {
    3: { location: 'coruscant', faction: 'empire', active: true },
    4: { location: 'various', faction: 'empire', active: true },
    5: { location: 'various', faction: 'empire', active: true },
    6: { location: 'death-star', faction: 'empire', active: true },
    7: { location: 'death-star', faction: 'empire', active: true },
  }},

  // ── MANDALORIAN ERA ──
  { id: 'din-djarin', name: 'Din Djarin', subtitle: 'The Mandalorian / Grogu\'s Guardian', states: {
    11: { location: 'nevarro', faction: 'mandalorian', active: true },
  }},
  { id: 'grogu', name: 'Grogu', subtitle: 'The Child / Force-Sensitive Foundling', states: {
    3: { location: 'coruscant', faction: 'jedi', active: true },
    11: { location: 'nevarro', faction: 'mandalorian', active: true },
  }},
  { id: 'bo-katan', name: 'Bo-Katan Kryze', subtitle: 'Mandalorian Leader', states: {
    2: { location: 'mandalore', faction: 'mandalorian', active: true },
    11: { location: 'mandalore', faction: 'mandalorian', active: true },
  }},
  { id: 'moff-gideon', name: 'Moff Gideon', subtitle: 'Imperial Remnant Commander', states: {
    11: { location: 'various', faction: 'empire', active: true },
  }},

  // ── SEQUEL TRILOGY ──
  { id: 'rey', name: 'Rey', subtitle: 'Scavenger / Jedi', states: {
    12: { location: 'jakku', faction: 'independent', active: true },
    13: { location: 'ahch-to', faction: 'resistance', active: true },
    14: { location: 'exegol', faction: 'resistance', active: true },
  }},
  { id: 'kylo', name: 'Kylo Ren', subtitle: 'Supreme Leader / Ben Solo', states: {
    12: { location: 'starkiller', faction: 'first-order', active: true },
    13: { location: 'various', faction: 'first-order', active: true },
    14: { location: 'exegol', faction: 'first-order', active: true },
  }},
  { id: 'finn', name: 'Finn', subtitle: 'Former Stormtrooper / Resistance Fighter', states: {
    12: { location: 'jakku', faction: 'resistance', active: true },
    13: { location: 'crait', faction: 'resistance', active: true },
    14: { location: 'various', faction: 'resistance', active: true },
  }},
  { id: 'poe', name: 'Poe Dameron', subtitle: 'Resistance Pilot / Commander', states: {
    12: { location: 'd-qar', faction: 'resistance', active: true },
    13: { location: 'crait', faction: 'resistance', active: true },
    14: { location: 'various', faction: 'resistance', active: true },
  }},
];

/*
 * ZZStructure LINKS — respecting Restriction R where possible:
 * each node has at most 1 incoming + 1 outgoing edge per dimension at any time.
 */
const ZZ_LINKS = [
  // ══════════════════════════════════════════════
  // COMMAND — organizational/military hierarchy
  // ══════════════════════════════════════════════
  // Jedi Council chain
  { source: 'yoda', target: 'mace-windu', dimension: 'command', timeRange: [0, 3] },
  { source: 'mace-windu', target: 'obi-wan', dimension: 'command', timeRange: [0, 2] },
  { source: 'obi-wan', target: 'anakin', dimension: 'command', timeRange: [1, 2] },
  // Sith command
  { source: 'palpatine', target: 'dooku', dimension: 'command', timeRange: [1, 2] },
  // Imperial chain
  { source: 'palpatine', target: 'tarkin', dimension: 'command', timeRange: [3, 7] },
  { source: 'tarkin', target: 'anakin', dimension: 'command', timeRange: [4, 7] },
  { source: 'palpatine', target: 'anakin', dimension: 'command', timeRange: [8, 9] },
  // Rebel / Andor network
  { source: 'mon-mothma', target: 'luthen', dimension: 'command', timeRange: [5, 5] },
  { source: 'luthen', target: 'cassian', dimension: 'command', timeRange: [5, 5] },
  { source: 'dedra', target: 'syril', dimension: 'command', timeRange: [5, 5] },
  // Rogue One
  { source: 'mon-mothma', target: 'jyn', dimension: 'command', timeRange: [6, 6] },
  { source: 'jyn', target: 'cassian', dimension: 'command', timeRange: [6, 6] },
  // Rebel Alliance OT
  { source: 'mon-mothma', target: 'leia', dimension: 'command', timeRange: [7, 10] },
  { source: 'leia', target: 'han', dimension: 'command', timeRange: [8, 9] },
  // Mandalorian
  { source: 'bo-katan', target: 'din-djarin', dimension: 'command', timeRange: [11, 11] },
  // Resistance
  { source: 'leia', target: 'poe', dimension: 'command', timeRange: [12, 14] },
  { source: 'poe', target: 'finn', dimension: 'command', timeRange: [12, 14] },

  // ══════════════════════════════════════════════
  // BOND — personal relationships
  // ══════════════════════════════════════════════
  { source: 'qui-gon', target: 'obi-wan', dimension: 'bond', timeRange: [0, 0] },
  { source: 'obi-wan', target: 'anakin', dimension: 'bond', timeRange: [1, 3] },
  { source: 'anakin', target: 'padme', dimension: 'bond', timeRange: [1, 3] },
  { source: 'r2d2', target: 'c3po', dimension: 'bond', timeRange: [1, 14] },
  { source: 'lando', target: 'chewie', dimension: 'bond', timeRange: [8, 9] },
  { source: 'chewie', target: 'han', dimension: 'bond', timeRange: [7, 12] },
  { source: 'han', target: 'leia', dimension: 'bond', timeRange: [8, 12] },
  { source: 'leia', target: 'luke', dimension: 'bond', timeRange: [7, 14] },
  { source: 'din-djarin', target: 'grogu', dimension: 'bond', timeRange: [11, 11] },
  { source: 'rey', target: 'finn', dimension: 'bond', timeRange: [12, 14] },
  { source: 'finn', target: 'poe', dimension: 'bond', timeRange: [12, 14] },
  { source: 'mon-mothma', target: 'cassian', dimension: 'bond', timeRange: [5, 6] },
  { source: 'cassian', target: 'jyn', dimension: 'bond', timeRange: [6, 6] },
  { source: 'baze', target: 'chirrut', dimension: 'bond', timeRange: [6, 6] },
  { source: 'rey', target: 'kylo', dimension: 'bond', timeRange: [14, 14] },

  // ══════════════════════════════════════════════
  // LOCALE — co-location chains
  // ══════════════════════════════════════════════
  // Naboo
  { source: 'qui-gon', target: 'obi-wan', dimension: 'locale', timeRange: [0, 0] },
  { source: 'obi-wan', target: 'padme', dimension: 'locale', timeRange: [0, 0] },
  // Geonosis
  { source: 'obi-wan', target: 'anakin', dimension: 'locale', timeRange: [1, 1] },
  { source: 'anakin', target: 'padme', dimension: 'locale', timeRange: [1, 1] },
  { source: 'yoda', target: 'mace-windu', dimension: 'locale', timeRange: [1, 1] },
  { source: 'dooku', target: 'boba-fett', dimension: 'locale', timeRange: [1, 1] },
  // Coruscant during Clone Wars
  { source: 'palpatine', target: 'mace-windu', dimension: 'locale', timeRange: [2, 3] },
  // Ferrix / Andor era
  { source: 'luthen', target: 'cassian', dimension: 'locale', timeRange: [5, 5] },
  { source: 'dedra', target: 'syril', dimension: 'locale', timeRange: [5, 5] },
  // Scarif
  { source: 'jyn', target: 'cassian', dimension: 'locale', timeRange: [6, 6] },
  { source: 'cassian', target: 'k2so', dimension: 'locale', timeRange: [6, 6] },
  { source: 'chirrut', target: 'baze', dimension: 'locale', timeRange: [6, 6] },
  // Death Star
  { source: 'tarkin', target: 'anakin', dimension: 'locale', timeRange: [7, 7] },
  { source: 'palpatine', target: 'anakin', dimension: 'locale', timeRange: [9, 9] },
  // Yavin
  { source: 'mon-mothma', target: 'leia', dimension: 'locale', timeRange: [7, 7] },
  { source: 'leia', target: 'luke', dimension: 'locale', timeRange: [7, 7] },
  { source: 'luke', target: 'han', dimension: 'locale', timeRange: [7, 7] },
  { source: 'han', target: 'chewie', dimension: 'locale', timeRange: [7, 7] },
  // Hoth
  { source: 'leia', target: 'han', dimension: 'locale', timeRange: [8, 8] },
  { source: 'han', target: 'chewie', dimension: 'locale', timeRange: [8, 8] },
  // Dagobah
  { source: 'yoda', target: 'luke', dimension: 'locale', timeRange: [8, 8] },
  { source: 'luke', target: 'r2d2', dimension: 'locale', timeRange: [8, 8] },
  // Bespin
  { source: 'lando', target: 'boba-fett', dimension: 'locale', timeRange: [8, 8] },
  // Endor
  { source: 'luke', target: 'leia', dimension: 'locale', timeRange: [9, 9] },
  { source: 'leia', target: 'han', dimension: 'locale', timeRange: [9, 9] },
  { source: 'han', target: 'chewie', dimension: 'locale', timeRange: [9, 9] },
  { source: 'chewie', target: 'lando', dimension: 'locale', timeRange: [9, 9] },
  // Nevarro
  { source: 'din-djarin', target: 'grogu', dimension: 'locale', timeRange: [11, 11] },
  // Resistance base
  { source: 'leia', target: 'poe', dimension: 'locale', timeRange: [12, 13] },
  { source: 'poe', target: 'finn', dimension: 'locale', timeRange: [13, 13] },
  // Ahch-To
  { source: 'luke', target: 'rey', dimension: 'locale', timeRange: [13, 13] },
  { source: 'rey', target: 'chewie', dimension: 'locale', timeRange: [13, 13] },
  // Exegol
  { source: 'palpatine', target: 'rey', dimension: 'locale', timeRange: [14, 14] },
  { source: 'rey', target: 'kylo', dimension: 'locale', timeRange: [14, 14] },

  // ══════════════════════════════════════════════
  // RIVALRY — adversarial connections
  // ══════════════════════════════════════════════
  { source: 'obi-wan', target: 'dooku', dimension: 'rivalry', timeRange: [1, 1] },
  { source: 'anakin', target: 'dooku', dimension: 'rivalry', timeRange: [3, 3] },
  { source: 'obi-wan', target: 'anakin', dimension: 'rivalry', timeRange: [3, 3] },
  { source: 'mace-windu', target: 'palpatine', dimension: 'rivalry', timeRange: [3, 3] },
  { source: 'dedra', target: 'cassian', dimension: 'rivalry', timeRange: [5, 6] },
  { source: 'saw', target: 'tarkin', dimension: 'rivalry', timeRange: [5, 6] },
  { source: 'tarkin', target: 'leia', dimension: 'rivalry', timeRange: [7, 7] },
  { source: 'anakin', target: 'luke', dimension: 'rivalry', timeRange: [8, 9] },
  { source: 'luke', target: 'palpatine', dimension: 'rivalry', timeRange: [9, 9] },
  { source: 'han', target: 'boba-fett', dimension: 'rivalry', timeRange: [8, 9] },
  { source: 'moff-gideon', target: 'din-djarin', dimension: 'rivalry', timeRange: [11, 11] },
  { source: 'kylo', target: 'finn', dimension: 'rivalry', timeRange: [12, 12] },
  { source: 'kylo', target: 'rey', dimension: 'rivalry', timeRange: [13, 13] },
  { source: 'rey', target: 'palpatine', dimension: 'rivalry', timeRange: [14, 14] },

  // ══════════════════════════════════════════════
  // LINEAGE — Force tradition (master-apprentice)
  // ══════════════════════════════════════════════
  { source: 'qui-gon', target: 'obi-wan', dimension: 'lineage', timeRange: [0, 0] },
  { source: 'obi-wan', target: 'anakin', dimension: 'lineage', timeRange: [1, 3] },
  { source: 'palpatine', target: 'dooku', dimension: 'lineage', timeRange: [1, 2] },
  { source: 'palpatine', target: 'anakin', dimension: 'lineage', timeRange: [3, 9] },
  { source: 'obi-wan', target: 'luke', dimension: 'lineage', timeRange: [7, 7] },
  { source: 'yoda', target: 'luke', dimension: 'lineage', timeRange: [8, 8] },
  { source: 'luke', target: 'kylo', dimension: 'lineage', timeRange: [12, 12] },
  { source: 'luke', target: 'rey', dimension: 'lineage', timeRange: [13, 13] },
  { source: 'palpatine', target: 'kylo', dimension: 'lineage', timeRange: [13, 14] },

  // ══════════════════════════════════════════════
  // MISSION — temporary teams and operations
  // ══════════════════════════════════════════════
  // Naboo mission
  { source: 'qui-gon', target: 'obi-wan', dimension: 'mission', timeRange: [0, 0] },
  { source: 'obi-wan', target: 'padme', dimension: 'mission', timeRange: [0, 0] },
  { source: 'padme', target: 'r2d2', dimension: 'mission', timeRange: [0, 0] },
  // Geonosis arena
  { source: 'obi-wan', target: 'anakin', dimension: 'mission', timeRange: [1, 1] },
  { source: 'anakin', target: 'padme', dimension: 'mission', timeRange: [1, 1] },
  // Rebel spy network
  { source: 'mon-mothma', target: 'luthen', dimension: 'mission', timeRange: [5, 5] },
  { source: 'luthen', target: 'cassian', dimension: 'mission', timeRange: [5, 5] },
  // Rogue One team
  { source: 'jyn', target: 'cassian', dimension: 'mission', timeRange: [6, 6] },
  { source: 'cassian', target: 'k2so', dimension: 'mission', timeRange: [6, 6] },
  { source: 'k2so', target: 'chirrut', dimension: 'mission', timeRange: [6, 6] },
  { source: 'chirrut', target: 'baze', dimension: 'mission', timeRange: [6, 6] },
  // Death Star assault
  { source: 'luke', target: 'han', dimension: 'mission', timeRange: [7, 7] },
  { source: 'han', target: 'chewie', dimension: 'mission', timeRange: [7, 7] },
  // Hoth evacuation
  { source: 'leia', target: 'han', dimension: 'mission', timeRange: [8, 8] },
  { source: 'han', target: 'chewie', dimension: 'mission', timeRange: [8, 8] },
  { source: 'chewie', target: 'c3po', dimension: 'mission', timeRange: [8, 8] },
  // Endor strike
  { source: 'han', target: 'leia', dimension: 'mission', timeRange: [9, 9] },
  { source: 'leia', target: 'chewie', dimension: 'mission', timeRange: [9, 9] },
  { source: 'lando', target: 'r2d2', dimension: 'mission', timeRange: [9, 9] },
  // Mando rescue
  { source: 'bo-katan', target: 'din-djarin', dimension: 'mission', timeRange: [11, 11] },
  { source: 'din-djarin', target: 'grogu', dimension: 'mission', timeRange: [11, 11] },
  // Starkiller assault
  { source: 'finn', target: 'rey', dimension: 'mission', timeRange: [12, 12] },
  { source: 'rey', target: 'chewie', dimension: 'mission', timeRange: [12, 12] },
  { source: 'poe', target: 'finn', dimension: 'mission', timeRange: [12, 12] },
  // Exegol
  { source: 'rey', target: 'kylo', dimension: 'mission', timeRange: [14, 14] },
  { source: 'poe', target: 'finn', dimension: 'mission', timeRange: [14, 14] },
  { source: 'lando', target: 'chewie', dimension: 'mission', timeRange: [14, 14] },
];
