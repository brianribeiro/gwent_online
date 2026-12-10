// Decks pré-definidos, como objetos JavaScript editáveis.
// leader: índice do líder em card_dict. Cada linha de cards é [índice da carta, quantidade].
// Os comentários identificam os nomes atuais; não são identificadores estáveis.
// O formato dos arquivos de baralho exportados/importados continua idêntico.

let premade_deck = [
  // Deck 0 — realms — Foltest - The Siegemaster
  {
    faction: "realms",
    leader: 130, // Foltest - The Siegemaster
    cards: [
      [3, 3], // Decoy
      [6, 3], // Scorch
      [2, 2], // Biting Frost
      [8, 1], // Clear Weather
      [5, 1], // Impenetrable Fog
      [10, 1], // Cirilla Fiona Elen Riannon
      [17, 1], // Geralt of Rivia
      [133, 1], // John Natalis
      [136, 1], // Philippa Eilhart
      [152, 1], // Vernon Roche
      [118, 1], // Catapult
      [119, 1], // Catapult
      [23, 1], // Yennefer of Vengerberg
      [113, 1], // Ballista
      [114, 1], // Ballista
      [149, 1], // Siege Tower
      [150, 1], // Trebuchet
      [151, 1], // Trebuchet
      [135, 1], // Dun Banner Medic
      [140, 1], // Prince Stennis
      [260, 1], // Shani
      [251, 1], // Battering Ram
      [144, 1], // Sigismund Dijkstra
      [124, 1], // Kaedweni Siege Expert
      [126, 1], // Kaedweni Siege Expert
      [148, 1], // Thaler
      [12, 1], // Mysterious Elf
    ]
  },

  // Deck 1 — realms — Foltest - Lord Commander of the North
  {
    faction: "realms",
    leader: 129, // Foltest - Lord Commander of the North
    cards: [
      [1, 1], // Commander's Horn
      [3, 2], // Decoy
      [6, 3], // Scorch
      [7, 2], // Skellige Storm
      [17, 1], // Geralt of Rivia
      [127, 1], // Esterad Thyssen
      [259, 1], // Radovid
      [257, 1], // Meve
      [22, 1], // Villentretenmerth
      [23, 1], // Yennefer of Vengerberg
      [227, 1], // Eskel
      [229, 1], // Lambert
      [18, 1], // Olgierd von Everec
      [21, 1], // Vesemir
      [135, 1], // Dun Banner Medic
      [140, 1], // Prince Stennis
      [260, 1], // Shani
      [153, 1], // Ves
      [24, 1], // Zoltan Chivay
      [120, 1], // Blue Stripes Commando
      [121, 1], // Blue Stripes Commando
      [122, 1], // Blue Stripes Commando
      [144, 1], // Sigismund Dijkstra
      [9, 1], // Geralt of Rivia - Roach
      [11, 1], // Dandelion
      [12, 1], // Mysterious Elf
    ]
  },

  // Deck 2 — realms — Foltest - Son of Medell
  {
    faction: "realms",
    leader: 132, // Foltest - Son of Medell
    cards: [
      [3, 2], // Decoy
      [6, 2], // Scorch
      [2, 1], // Biting Frost
      [8, 1], // Clear Weather
      [10, 1], // Cirilla Fiona Elen Riannon
      [17, 1], // Geralt of Rivia
      [136, 1], // Philippa Eilhart
      [23, 1], // Yennefer of Vengerberg
      [123, 1], // Dethmold
      [115, 1], // Crinfrid Reavers Dragon Hunter
      [116, 1], // Crinfrid Reavers Dragon Hunter
      [117, 1], // Crinfrid Reavers Dragon Hunter
      [135, 1], // Dun Banner Medic
      [134, 1], // Keira Metz
      [260, 1], // Shani
      [145, 1], // Síle de Tansarville
      [16, 3], // Gaunter O'Dimm - Darkness
      [230, 1], // Operator
      [141, 1], // Sabrina Glevissig
      [142, 1], // Sheldon Skaggs
      [144, 1], // Sigismund Dijkstra
      [258, 1], // Priscilla
      [20, 1], // Cow
      [12, 1], // Mysterious Elf
    ]
  },

  // Deck 3 — realms — Foltest - King of Temeria
  {
    faction: "realms",
    leader: 128, // Foltest - King of Temeria
    cards: [
      [3, 1], // Decoy
      [6, 2], // Scorch
      [7, 1], // Skellige Storm
      [17, 1], // Geralt of Rivia
      [133, 1], // John Natalis
      [152, 1], // Vernon Roche
      [257, 1], // Meve
      [19, 1], // Triss Merigold
      [22, 1], // Villentretenmerth
      [23, 1], // Yennefer of Vengerberg
      [135, 1], // Dun Banner Medic
      [143, 1], // Siegfried of Denesle
      [252, 1], // Redanian Elite
      [253, 1], // Redanian Elite
      [9, 1], // Geralt of Rivia - Roach
      [11, 1], // Dandelion
      [254, 1], // Temerian Infantry
      [255, 1], // Temerian Infantry
      [256, 1], // Temerian Infantry
      [154, 1], // Yarpen Zigrin
      [137, 1], // Poor Fucking Infantry
      [138, 1], // Poor Fucking Infantry
      [139, 1], // Poor Fucking Infantry
      [148, 1], // Thaler
      [12, 1], // Mysterious Elf
    ]
  },

  // Deck 4 — realms — Foltest - The Steel-Forged
  {
    faction: "realms",
    leader: 131, // Foltest - The Steel-Forged
    cards: [
      [127, 1], // Esterad Thyssen
      [133, 1], // John Natalis
      [136, 1], // Philippa Eilhart
      [118, 1], // Catapult
      [119, 1], // Catapult
      [19, 1], // Triss Merigold
      [135, 1], // Dun Banner Medic
      [260, 1], // Shani
      [16, 3], // Gaunter O'Dimm - Darkness
      [254, 1], // Temerian Infantry
      [255, 1], // Temerian Infantry
      [256, 1], // Temerian Infantry
      [125, 1], // Kaedweni Siege Expert
      [137, 1], // Poor Fucking Infantry
      [138, 1], // Poor Fucking Infantry
      [139, 1], // Poor Fucking Infantry
      [146, 1], // Redanian Foot Soldier
      [147, 1], // Redanian Foot Soldier
      [20, 1], // Cow
      [12, 1], // Mysterious Elf
    ]
  },

  // Deck 5 — monsters — Eredin - King of the Wild Hunt
  {
    faction: "monsters",
    leader: 43, // Eredin - King of the Wild Hunt
    cards: [
      [1, 1], // Commander's Horn
      [3, 2], // Decoy
      [6, 3], // Scorch
      [8, 2], // Clear Weather
      [7, 2], // Skellige Storm
      [10, 1], // Cirilla Fiona Elen Riannon
      [17, 1], // Geralt of Rivia
      [232, 1], // Caranthir
      [36, 1], // Draug
      [52, 1], // Imlerith
      [54, 1], // Leshen
      [239, 1], // Dettlaff Superior Vampire
      [53, 1], // Kayran
      [63, 1], // Toad
      [22, 1], // Villentretenmerth
      [23, 1], // Yennefer of Vengerberg
      [25, 1], // Arachas- Behemoth
      [56, 1], // Crone - AWhispess
      [57, 1], // Crone - Brewess
      [58, 1], // Crone - Weavess
      [233, 1], // Caranthir - AWild Hunt Rider
      [234, 1], // Caranthir - BWild Hunt Rider
      [235, 1], // Caranthir - CWild Hunt Rider
      [68, 1], // Vampire - Katakan
      [26, 1], // Arachas 
      [27, 1], // Arachas 
      [28, 1], // Arachas 
      [238, 1], // Vampire - Alp
      [69, 1], // Vampire - Bruxa
      [65, 1], // Vampire - Ekimmara
      [66, 1], // Vampire - Fleder
      [67, 1], // Vampire - Garkain
      [9, 1], // Geralt of Rivia - Roach
      [11, 1], // Dandelion
      [12, 1], // Mysterious Elf
    ]
  },

  // Deck 6 — monsters — Eredin - Commander of the Red Riders
  {
    faction: "monsters",
    leader: 40, // Eredin - Commander of the Red Riders
    cards: [
      [1, 1], // Commander's Horn
      [3, 2], // Decoy
      [6, 2], // Scorch
      [8, 1], // Clear Weather
      [7, 2], // Skellige Storm
      [10, 1], // Cirilla Fiona Elen Riannon
      [17, 1], // Geralt of Rivia
      [232, 1], // Caranthir
      [36, 1], // Draug
      [52, 1], // Imlerith
      [239, 1], // Dettlaff Superior Vampire
      [53, 1], // Kayran
      [19, 1], // Triss Merigold
      [22, 1], // Villentretenmerth
      [23, 1], // Yennefer of Vengerberg
      [25, 1], // Arachas- Behemoth
      [35, 1], // Fiend
      [233, 1], // Caranthir - AWild Hunt Rider
      [234, 1], // Caranthir - BWild Hunt Rider
      [235, 1], // Caranthir - CWild Hunt Rider
      [64, 1], // Forktail
      [49, 1], // Griffin
      [237, 1], // Succubus
      [26, 1], // Arachas 
      [27, 1], // Arachas 
      [28, 1], // Arachas 
      [16, 3], // Gaunter O'Dimm - Darkness
      [11, 1], // Dandelion
      [59, 1], // Nekker
      [60, 1], // Nekker
      [61, 1], // Nekker
      [20, 1], // Cow
      [12, 1], // Mysterious Elf
    ]
  },

  // Deck 7 — monsters — Eredin - Bringer of Death
  {
    faction: "monsters",
    leader: 41, // Eredin - Bringer of Death
    cards: [
      [1, 1], // Commander's Horn
      [3, 1], // Decoy
      [6, 2], // Scorch
      [0, 2], // Torrential Rain
      [10, 1], // Cirilla Fiona Elen Riannon
      [36, 1], // Draug
      [52, 1], // Imlerith
      [54, 1], // Leshen
      [53, 1], // Kayran
      [63, 1], // Toad
      [22, 1], // Villentretenmerth
      [23, 1], // Yennefer of Vengerberg
      [56, 1], // Crone - AWhispess
      [57, 1], // Crone - Brewess
      [58, 1], // Crone - Weavess
      [233, 1], // Caranthir - AWild Hunt Rider
      [234, 1], // Caranthir - BWild Hunt Rider
      [235, 1], // Caranthir - CWild Hunt Rider
      [45, 1], // Frightener
      [29, 1], // Grave Hag
      [34, 1], // Plague Maiden
      [46, 1], // Botchling
      [16, 3], // Gaunter O'Dimm - Darkness
      [51, 1], // Celaeno Harpy
      [39, 1], // Endrega
      [62, 1], // Foglet
      [50, 1], // Harpy
      [59, 1], // Nekker
      [60, 1], // Nekker
      [61, 1], // Nekker
      [20, 1], // Cow
      [12, 1], // Mysterious Elf
    ]
  },

  // Deck 8 — monsters — Eredin - Destroyer of Worlds
  {
    faction: "monsters",
    leader: 42, // Eredin - Destroyer of Worlds
    cards: [
      [1, 1], // Commander's Horn
      [3, 1], // Decoy
      [6, 2], // Scorch
      [36, 1], // Draug
      [54, 1], // Leshen
      [53, 1], // Kayran
      [22, 1], // Villentretenmerth
      [23, 1], // Yennefer of Vengerberg
      [25, 1], // Arachas- Behemoth
      [37, 1], // Earth Elemental
      [35, 1], // Fiend
      [38, 1], // Fire Elemental
      [240, 1], // Yghern
      [236, 1], // Cyclops
      [64, 1], // Forktail
      [45, 1], // Frightener
      [48, 1], // Ice Giant
      [16, 3], // Gaunter O'Dimm - Darkness
      [65, 1], // Vampire - Ekimmara
      [66, 1], // Vampire - Fleder
      [67, 1], // Vampire - Garkain
      [11, 1], // Dandelion
      [47, 1], // Gargoyle
      [20, 1], // Cow
      [12, 1], // Mysterious Elf
    ]
  },

  // Deck 9 — monsters — Eredin Bréacc Glas - The Treacherous
  {
    faction: "monsters",
    leader: 44, // Eredin Bréacc Glas - The Treacherous
    cards: [
      [3, 1], // Decoy
      [6, 1], // Scorch
      [232, 1], // Caranthir
      [52, 1], // Imlerith
      [53, 1], // Kayran
      [19, 1], // Triss Merigold
      [23, 1], // Yennefer of Vengerberg
      [18, 1], // Olgierd von Everec
      [231, 1], // Barghest
      [234, 1], // Caranthir - BWild Hunt Rider
      [34, 1], // Plague Maiden
      [237, 1], // Succubus
      [55, 1], // Werewolf
      [26, 1], // Arachas 
      [28, 1], // Arachas 
      [238, 1], // Vampire - Alp
      [69, 1], // Vampire - Bruxa
      [33, 1], // Cockatrice
      [11, 1], // Dandelion
      [59, 1], // Nekker
      [60, 1], // Nekker
      [70, 1], // Wyvern
      [30, 1], // Ghoul
      [31, 1], // Ghoul
      [32, 1], // Ghoul
    ]
  },

  // Deck 10 — nilfgaard — Emhyr var Emreis - the White Flame
  {
    faction: "nilfgaard",
    leader: 88, // Emhyr var Emreis - the White Flame
    cards: [
      [1, 1], // Commander's Horn
      [3, 3], // Decoy
      [6, 3], // Scorch
      [8, 1], // Clear Weather
      [7, 2], // Skellige Storm
      [10, 1], // Cirilla Fiona Elen Riannon
      [17, 1], // Geralt of Rivia
      [97, 1], // Letho of Gulet
      [99, 1], // Menno Coehoorn
      [106, 1], // Stefan Skellen
      [250, 1], // Vilgefortz
      [249, 1], // Rience
      [105, 1], // Shilard Fitz-Oesterlen
      [22, 1], // Villentretenmerth
      [23, 1], // Yennefer of Vengerberg
      [18, 1], // Olgierd von Everec
      [244, 1], // Witcher - Auckes
      [245, 1], // Witcher - Serrit
      [95, 1], // Young Emissary
      [96, 1], // Young Emissary
      [111, 1], // Vattier de Rideaux
      [9, 1], // Geralt of Rivia - Roach
      [80, 1], // Impera Brigade Guard
      [81, 1], // Impera Brigade Guard
      [82, 1], // Impera Brigade Guard
      [83, 1], // Impera Brigade Guard
      [11, 1], // Dandelion
      [74, 1], // Etolian Auxiliary Archers
      [75, 1], // Etolian Auxiliary Archers
      [12, 1], // Mysterious Elf
      [103, 1], // Siege Technician
    ]
  },

  // Deck 11 — nilfgaard — Emhyr var Emreis - The Relentless
  {
    faction: "nilfgaard",
    leader: 89, // Emhyr var Emreis - The Relentless
    cards: [
      [1, 1], // Commander's Horn
      [3, 2], // Decoy
      [6, 3], // Scorch
      [2, 2], // Biting Frost
      [10, 1], // Cirilla Fiona Elen Riannon
      [17, 1], // Geralt of Rivia
      [72, 1], // Black Infantry Archer
      [73, 1], // Black Infantry Archer
      [99, 1], // Menno Coehoorn
      [109, 1], // Tibor Eggebracht
      [106, 1], // Stefan Skellen
      [250, 1], // Vilgefortz
      [241, 1], // Anna Henrietta
      [105, 1], // Shilard Fitz-Oesterlen
      [22, 1], // Villentretenmerth
      [23, 1], // Yennefer of Vengerberg
      [76, 1], // Assire var Anahid
      [94, 1], // Fringilla Vigo
      [18, 1], // Olgierd von Everec
      [242, 1], // Ard Feainn Crossbowman
      [243, 1], // Ard Feainn Crossbowman
      [85, 1], // Cynthia
      [16, 3], // Gaunter O'Dimm - Darkness
      [111, 1], // Vattier de Rideaux
      [74, 1], // Etolian Auxiliary Archers
      [75, 1], // Etolian Auxiliary Archers
      [20, 1], // Cow
      [12, 1], // Mysterious Elf
    ]
  },

  // Deck 12 — nilfgaard — Emhyr var Emreis - Invader of the North
  {
    faction: "nilfgaard",
    leader: 90, // Emhyr var Emreis - Invader of the North
    cards: [
      [1, 1], // Commander's Horn
      [3, 2], // Decoy
      [6, 2], // Scorch
      [2, 1], // Biting Frost
      [10, 1], // Cirilla Fiona Elen Riannon
      [93, 1], // Heavy Zerrikanian Fire Scorpion
      [97, 1], // Letho of Gulet
      [99, 1], // Menno Coehoorn
      [101, 1], // Morvran Voorhis
      [109, 1], // Tibor Eggebracht
      [250, 1], // Vilgefortz
      [241, 1], // Anna Henrietta
      [105, 1], // Shilard Fitz-Oesterlen
      [22, 1], // Villentretenmerth
      [91, 1], // Siege Engineer
      [248, 1], // Hefty Helge
      [104, 1], // Renuald aep Matsen
      [92, 1], // Zerrikanian Fire Scorpion
      [247, 1], // Combat Engineer
      [110, 1], // Vanhemar
      [111, 1], // Vattier de Rideaux
      [102, 1], // Puttkammer
      [98, 1], // Rotten Mangonel
      [75, 1], // Etolian Auxiliary Archers
      [12, 1], // Mysterious Elf
      [103, 1], // Siege Technician
    ]
  },

  // Deck 13 — nilfgaard — Emhyr var Emreis - the White Flame
  {
    faction: "nilfgaard",
    leader: 88, // Emhyr var Emreis - the White Flame
    cards: [
      [3, 1], // Decoy
      [6, 2], // Scorch
      [7, 1], // Skellige Storm
      [17, 1], // Geralt of Rivia
      [97, 1], // Letho of Gulet
      [106, 1], // Stefan Skellen
      [241, 1], // Anna Henrietta
      [22, 1], // Villentretenmerth
      [23, 1], // Yennefer of Vengerberg
      [84, 1], // Cahir Mawr Dyffryn aep Ceallach
      [246, 1], // Damien de la Tour
      [227, 1], // Eskel
      [229, 1], // Lambert
      [18, 1], // Olgierd von Everec
      [21, 1], // Vesemir
      [108, 1], // Rainfarn
      [9, 1], // Geralt of Rivia - Roach
      [80, 1], // Impera Brigade Guard
      [81, 1], // Impera Brigade Guard
      [11, 1], // Dandelion
      [77, 1], // Nausicaa Cavalry Rider
      [78, 1], // Nausicaa Cavalry Rider
      [79, 1], // Nausicaa Cavalry Rider
      [112, 1], // Vreemde
      [74, 1], // Etolian Auxiliary Archers
      [20, 1], // Cow
      [12, 1], // Mysterious Elf
    ]
  },

  // Deck 14 — nilfgaard — Emhyr var Emreis - His Imperial Majesty
  {
    faction: "nilfgaard",
    leader: 86, // Emhyr var Emreis - His Imperial Majesty
    cards: [
      [3, 1], // Decoy
      [0, 1], // Torrential Rain
      [10, 1], // Cirilla Fiona Elen Riannon
      [109, 1], // Tibor Eggebracht
      [241, 1], // Anna Henrietta
      [249, 1], // Rience
      [19, 1], // Triss Merigold
      [22, 1], // Villentretenmerth
      [226, 1], // Alzur
      [13, 1], // Emiel Regis Rohellec Terzieff
      [104, 1], // Renuald aep Matsen
      [16, 3], // Gaunter O'Dimm - Darkness
      [228, 1], // Eyck of Denesle
      [81, 1], // Impera Brigade Guard
      [100, 1], // Morteisen
      [71, 1], // Albrich
      [11, 1], // Dandelion
      [77, 1], // Nausicaa Cavalry Rider
      [78, 1], // Nausicaa Cavalry Rider
      [107, 1], // Sweers
      [75, 1], // Etolian Auxiliary Archers
      [20, 1], // Cow
    ]
  },

  // Deck 15 — scoiatael — Francesca Findabair - Daisy of the Valley
  {
    faction: "scoiatael",
    leader: 180, // Francesca Findabair - Daisy of the Valley
    cards: [
      [3, 3], // Decoy
      [6, 3], // Scorch
      [2, 2], // Biting Frost
      [8, 1], // Clear Weather
      [0, 1], // Torrential Rain
      [10, 1], // Cirilla Fiona Elen Riannon
      [17, 1], // Geralt of Rivia
      [184, 1], // Iorveth
      [185, 1], // Isengrim Faoiltiarna
      [189, 1], // Milva
      [194, 1], // Saesenthessis
      [270, 1], // The Great Oak
      [195, 1], // Schirru
      [22, 1], // Villentretenmerth
      [23, 1], // Yennefer of Vengerberg
      [269, 1], // Morenn
      [262, 1], // Aglais
      [266, 1], // Blue Mountain Elf
      [16, 3], // Gaunter O'Dimm - Darkness
      [263, 1], // Angus Bri Cri
      [174, 1], // Elven Skirmisher
      [175, 1], // Elven Skirmisher
      [176, 1], // Elven Skirmisher
      [186, 1], // Havekar Healer
      [187, 1], // Havekar Healer
      [188, 1], // Havekar Healer
      [12, 1], // Mysterious Elf
    ]
  },

  // Deck 16 — scoiatael — Francesca Findabair - Queen of Dol Blathanna
  {
    faction: "scoiatael",
    leader: 178, // Francesca Findabair - Queen of Dol Blathanna
    cards: [
      [1, 1], // Commander's Horn
      [3, 2], // Decoy
      [6, 3], // Scorch
      [0, 2], // Torrential Rain
      [10, 1], // Cirilla Fiona Elen Riannon
      [17, 1], // Geralt of Rivia
      [270, 1], // The Great Oak
      [195, 1], // Schirru
      [22, 1], // Villentretenmerth
      [23, 1], // Yennefer of Vengerberg
      [160, 1], // Dol Blathanna Scout
      [161, 1], // Dol Blathanna Scout
      [162, 1], // Dol Blathanna Scout
      [18, 1], // Olgierd von Everec
      [197, 1], // Yaevinn
      [261, 1], // Aelirenn
      [268, 1], // Dol Blathanna Sentry
      [190, 1], // Havekar Smuggler
      [191, 1], // Havekar Smuggler
      [192, 1], // Havekar Smuggler
      [262, 1], // Aglais
      [263, 1], // Angus Bri Cri
      [155, 1], // Dwarven Skirmisher
      [156, 1], // Dwarven Skirmisher
      [157, 1], // Dwarven Skirmisher
      [9, 1], // Geralt of Rivia - Roach
      [11, 1], // Dandelion
      [186, 1], // Havekar Healer
      [187, 1], // Havekar Healer
      [12, 1], // Mysterious Elf
    ]
  },

  // Deck 17 — scoiatael — Francesca Findabair - Hope of the Aen Seidhe
  {
    faction: "scoiatael",
    leader: 182, // Francesca Findabair - Hope of the Aen Seidhe
    cards: [
      [3, 2], // Decoy
      [6, 2], // Scorch
      [8, 1], // Clear Weather
      [0, 1], // Torrential Rain
      [173, 1], // Eithné
      [185, 1], // Isengrim Faoiltiarna
      [189, 1], // Milva
      [270, 1], // The Great Oak
      [22, 1], // Villentretenmerth
      [23, 1], // Yennefer of Vengerberg
      [159, 1], // Barclay Els
      [160, 1], // Dol Blathanna Scout
      [161, 1], // Dol Blathanna Scout
      [162, 1], // Dol Blathanna Scout
      [265, 1], // Eldain
      [177, 1], // Filavandrel aen Fidhail
      [197, 1], // Yaevinn
      [269, 1], // Morenn
      [163, 1], // Vrihedd Brigade Veteran
      [164, 1], // Vrihedd Brigade Veteran
      [262, 1], // Aglais
      [266, 1], // Blue Mountain Elf
      [166, 1], // Ciaran aep Easnillien
      [11, 1], // Dandelion
      [188, 1], // Havekar Healer
      [12, 1], // Mysterious Elf
    ]
  },

  // Deck 18 — scoiatael — Francesca Findabair - the Beautiful
  {
    faction: "scoiatael",
    leader: 179, // Francesca Findabair - the Beautiful
    cards: [
      [3, 1], // Decoy
      [6, 2], // Scorch
      [8, 1], // Clear Weather
      [173, 1], // Eithné
      [184, 1], // Iorveth
      [185, 1], // Isengrim Faoiltiarna
      [189, 1], // Milva
      [194, 1], // Saesenthessis
      [270, 1], // The Great Oak
      [195, 1], // Schirru
      [23, 1], // Yennefer of Vengerberg
      [226, 1], // Alzur
      [183, 1], // Ida Emean aep Sivney
      [18, 1], // Olgierd von Everec
      [264, 1], // Braenn
      [269, 1], // Morenn
      [266, 1], // Blue Mountain Elf
      [158, 1], // Dol Blathanna Archer
      [16, 3], // Gaunter O'Dimm - Darkness
      [230, 1], // Operator
      [165, 1], // Vrihedd Brigade Recruit
      [196, 1], // Toruviel
      [193, 1], // Riordain
      [186, 1], // Havekar Healer
    ]
  },

  // Deck 19 — scoiatael — Francesca Findabair - Daisy of the Valley
  {
    faction: "scoiatael",
    leader: 180, // Francesca Findabair - Daisy of the Valley
    cards: [
      [3, 1], // Decoy
      [6, 1], // Scorch
      [17, 1], // Geralt of Rivia
      [19, 1], // Triss Merigold
      [22, 1], // Villentretenmerth
      [159, 1], // Barclay Els
      [172, 1], // Dennis Cranmer
      [267, 1], // Gezras of Leyda
      [229, 1], // Lambert
      [261, 1], // Aelirenn
      [268, 1], // Dol Blathanna Sentry
      [190, 1], // Havekar Smuggler
      [191, 1], // Havekar Smuggler
      [167, 1], // Mahakaman Defender
      [168, 1], // Mahakaman Defender
      [169, 1], // Mahakaman Defender
      [170, 1], // Mahakaman Defender
      [171, 1], // Mahakaman Defender
      [24, 1], // Zoltan Chivay
      [263, 1], // Angus Bri Cri
      [155, 1], // Dwarven Skirmisher
      [157, 1], // Dwarven Skirmisher
      [228, 1], // Eyck of Denesle
      [9, 1], // Geralt of Rivia - Roach
      [11, 1], // Dandelion
      [20, 1], // Cow
    ]
  },

  // Deck 20 — skellige — Crach an Craite
  {
    faction: "skellige",
    leader: 280, // Crach an Craite
    cards: [
      [1, 1], // Commander's Horn
      [3, 3], // Decoy
      [6, 3], // Scorch
      [7, 3], // Skellige Storm
      [10, 1], // Cirilla Fiona Elen Riannon
      [17, 1], // Geralt of Rivia
      [221, 1], // Olaf
      [205, 1], // Cerys
      [274, 1], // Harald the Cripple
      [278, 1], // Svalblod
      [22, 1], // Villentretenmerth
      [23, 1], // Yennefer of Vengerberg
      [213, 3], // Clan an Craite Warrior
      [222, 1], // Clan Dimun Pirate
      [277, 2], // An Craite Raider
      [207, 1], // Cerys - Clan Drummond Shield Maiden
      [208, 1], // Cerys - Clan Drummond Shield Maiden
      [209, 1], // Cerys - Clan Drummond Shield Maiden
      [9, 1], // Geralt of Rivia - Roach
      [204, 1], // Birna Bran
      [11, 1], // Dandelion
      [218, 1], // Kambi
      [12, 1], // Mysterious Elf
    ]
  },

  // Deck 21 — skellige — King Bran
  {
    faction: "skellige",
    leader: 281, // King Bran
    cards: [
      [3, 3], // Decoy
      [6, 1], // Scorch
      [2, 2], // Biting Frost
      [7, 2], // Skellige Storm
      [10, 1], // Cirilla Fiona Elen Riannon
      [17, 1], // Geralt of Rivia
      [205, 1], // Cerys
      [274, 1], // Harald the Cripple
      [215, 1], // Hjalmar
      [199, 1], // Ermion
      [22, 1], // Villentretenmerth
      [23, 1], // Yennefer of Vengerberg
      [210, 3], // War Longship
      [277, 2], // An Craite Raider
      [207, 1], // Cerys - Clan Drummond Shield Maiden
      [208, 1], // Cerys - Clan Drummond Shield Maiden
      [209, 1], // Cerys - Clan Drummond Shield Maiden
      [16, 3], // Gaunter O'Dimm - Darkness
      [211, 3], // Light Longship
      [204, 1], // Birna Bran
      [212, 1], // Draig Bon-Dhu
      [218, 1], // Kambi
      [12, 1], // Mysterious Elf
    ]
  },

  // Deck 22 — skellige — Crach an Craite
  {
    faction: "skellige",
    leader: 280, // Crach an Craite
    cards: [
      [3, 2], // Decoy
      [4, 2], // Mardroeme
      [6, 2], // Scorch
      [221, 1], // Olaf
      [274, 1], // Harald the Cripple
      [215, 1], // Hjalmar
      [199, 1], // Ermion
      [275, 1], // Knut the Callous
      [22, 1], // Villentretenmerth
      [23, 1], // Yennefer of Vengerberg
      [200, 3], // Clan Brokvar Archer
      [272, 1], // Coral
      [273, 1], // Gremist
      [219, 1], // Madman Lugos
      [271, 1], // Clan Drummond Berserker
      [202, 1], // Berserker
      [204, 1], // Birna Bran
      [11, 1], // Dandelion
      [203, 3], // Young Berserker
      [218, 1], // Kambi
      [12, 1], // Mysterious Elf
    ]
  },

  // Deck 23 — skellige — King Bran
  {
    faction: "skellige",
    leader: 281, // King Bran
    cards: [
      [3, 1], // Decoy
      [4, 1], // Mardroeme
      [6, 2], // Scorch
      [10, 1], // Cirilla Fiona Elen Riannon
      [205, 1], // Cerys
      [274, 1], // Harald the Cripple
      [276, 1], // Melusine
      [22, 1], // Villentretenmerth
      [220, 1], // Blueboy Lugos
      [18, 1], // Olgierd von Everec
      [21, 1], // Vesemir
      [271, 1], // Clan Drummond Berserker
      [13, 1], // Emiel Regis Rohellec Terzieff
      [207, 1], // Cerys - Clan Drummond Shield Maiden
      [208, 1], // Cerys - Clan Drummond Shield Maiden
      [209, 1], // Cerys - Clan Drummond Shield Maiden
      [201, 1], // Clan Heymaey Skald
      [198, 1], // Clan Tordarroch Armorsmith
      [206, 1], // Donar an Hindar
      [223, 1], // Svanrige
      [224, 1], // Udalryk
      [204, 1], // Birna Bran
      [11, 1], // Dandelion
      [218, 1], // Kambi
      [12, 1], // Mysterious Elf
    ]
  },

  // Deck 24 — skellige — Crach an Craite
  {
    faction: "skellige",
    leader: 280, // Crach an Craite
    cards: [
      [3, 1], // Decoy
      [6, 1], // Scorch
      [215, 1], // Hjalmar
      [199, 1], // Ermion
      [226, 1], // Alzur
      [200, 3], // Clan Brokvar Archer
      [222, 1], // Clan Dimun Pirate
      [272, 1], // Coral
      [273, 1], // Gremist
      [210, 1], // War Longship
      [216, 1], // Holger Blackhand
      [211, 2], // Light Longship
      [230, 1], // Operator
      [204, 1], // Birna Bran
      [212, 1], // Draig Bon-Dhu
      [15, 1], // Gaunter O'Dimm
      [203, 3], // Young Berserker
      [20, 1], // Cow
      [12, 1], // Mysterious Elf
    ]
  },

  // Deck 25 — nilfgaard — Emhyr var Emreis - the White Flame
  {
    faction: "nilfgaard",
    leader: 88, // Emhyr var Emreis - the White Flame
    cards: [
      [1, 3], // Commander's Horn
      [3, 3], // Decoy
      [6, 3], // Scorch
      [8, 1], // Clear Weather
      [10, 1], // Cirilla Fiona Elen Riannon
      [17, 1], // Geralt of Rivia
      [19, 1], // Triss Merigold
      [22, 1], // Villentretenmerth
      [23, 1], // Yennefer of Vengerberg
      [226, 1], // Alzur
      [227, 1], // Eskel
      [229, 1], // Lambert
      [18, 1], // Olgierd von Everec
      [21, 1], // Vesemir
      [13, 1], // Emiel Regis Rohellec Terzieff
      [24, 1], // Zoltan Chivay
      [16, 3], // Gaunter O'Dimm - Darkness
      [230, 1], // Operator
      [228, 1], // Eyck of Denesle
      [9, 1], // Geralt of Rivia - Roach
      [11, 1], // Dandelion
      [15, 1], // Gaunter O'Dimm
      [20, 1], // Cow
      [12, 1], // Mysterious Elf
    ]
  }
];

// Entrega uma cópia independente para montar a partida sem alterar o catálogo.
function clonePremadeDeck(index) {
  const deck = premade_deck[index];
  if (!deck) throw new RangeError("Deck pré-definido inexistente: " + index);
  return { faction: deck.faction, leader: deck.leader, cards: deck.cards.map(pair => [...pair]) };
}
