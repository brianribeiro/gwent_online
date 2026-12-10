/*
CATÁLOGO EDITÁVEL — cópia de cards.js, com uma ficha por carta.
Os dados, tipos e ordem originais foram preservados.
Este arquivo não está vinculado ao jogo; o cards.js original não foi alterado.

COMO EDITAR
- Duplique uma ficha para preparar uma carta nova. Separe as fichas por vírgula.
- O número do comentário é o ÍNDICE DA VERSÃO DE ORIGEM (começa em zero).
  Ao mover uma ficha, sua posição real muda; o comentário NÃO muda automaticamente.
- O campo id é legado e NÃO é o índice usado pelos decks no código atual.
- Não reordene o catálogo ativo sem migrar decks, líderes, referências fixas e testes.
- Para inserir sem deslocar cartas existentes, acrescente as novas fichas ao final.

CAMPOS
name: nome exibido. Alguns agrupamentos e efeitos dependem do nome exato.
id: valor legado original; pode estar vazio ou repetido.
deck: weather, special, neutral, realms, nilfgaard, monsters, scoiatael ou skellige.
row: vazio para especiais/clima; close, ranged, siege, agile ou leader nos demais.
strength: força base; string numérica ou vazia, conforme a carta.
ability: chaves separadas por espaço; vazio para nenhuma. Habilidade nova exige
         implementação em abilities.js, não apenas um nome novo nesta ficha.
filename: nome-base da imagem, sem extensão; preserve os arquivos correspondentes.
count: máximo de cópias disponíveis. Zero pode indicar carta gerada por efeito.

HABILIDADES PRESENTES NESTE CATÁLOGO:
  avenger
  avenger_kambi
  berserker
  bond
  clear
  crach_an_craite
  decoy
  emhyr_emperor
  emhyr_imperial
  emhyr_invader
  emhyr_relentless
  emhyr_whiteflame
  eredin_bringer_of_death
  eredin_commander
  eredin_destroyer
  eredin_king
  eredin_treacherous
  fog
  foltest_king
  foltest_lord
  foltest_siegemaster
  foltest_son
  foltest_steelforged
  francesca_beautiful
  francesca_daisy
  francesca_hope
  francesca_pureblood
  francesca_queen
  frost
  hero
  horn
  king_bran
  mardroeme
  medic
  morale
  muster
  rain
  scorch
  scorch_agile
  scorch_c
  scorch_r
  scorch_s
  spy

Os textos explicativos das habilidades ficam em abilities.js.
*/

var card_dict = [
  // Índice de origem: 0 | Torrential Rain
  {
    "name": "Torrential Rain",
    "id": "1",
    "deck": "weather",
    "row": "",
    "strength": "",
    "ability": "rain",
    "filename": "rain",
    "count": "3"
  },

  // Índice de origem: 1 | Commander's Horn
  {
    "name": "Commander's Horn",
    "id": "2",
    "deck": "special",
    "row": "",
    "strength": "",
    "ability": "horn",
    "filename": "horn",
    "count": "3"
  },

  // Índice de origem: 2 | Biting Frost
  {
    "name": "Biting Frost",
    "id": "3",
    "deck": "weather",
    "row": "",
    "strength": "",
    "ability": "frost",
    "filename": "frost",
    "count": "3"
  },

  // Índice de origem: 3 | Decoy
  {
    "name": "Decoy",
    "id": "4",
    "deck": "special",
    "row": "",
    "strength": "",
    "ability": "decoy",
    "filename": "decoy",
    "count": "3"
  },

  // Índice de origem: 4 | Mardroeme
  {
    "name": "Mardroeme",
    "id": "",
    "deck": "special",
    "row": "",
    "strength": "",
    "ability": "mardroeme",
    "filename": "mardroeme",
    "count": "3"
  },

  // Índice de origem: 5 | Impenetrable Fog
  {
    "name": "Impenetrable Fog",
    "id": "5",
    "deck": "weather",
    "row": "",
    "strength": "",
    "ability": "fog",
    "filename": "fog",
    "count": "3"
  },

  // Índice de origem: 6 | Scorch
  {
    "name": "Scorch",
    "id": "6",
    "deck": "special",
    "row": "",
    "strength": "",
    "ability": "scorch",
    "filename": "scorch",
    "count": "3"
  },

  // Índice de origem: 7 | Skellige Storm
  {
    "name": "Skellige Storm",
    "id": "",
    "deck": "weather",
    "row": "",
    "strength": "",
    "ability": "rain fog",
    "filename": "storm",
    "count": "3"
  },

  // Índice de origem: 8 | Clear Weather
  {
    "name": "Clear Weather",
    "id": "7",
    "deck": "weather",
    "row": "",
    "strength": "",
    "ability": "clear",
    "filename": "clear",
    "count": "3"
  },

  // Índice de origem: 9 | Geralt of Rivia - Roach
  {
    "name": "Geralt of Rivia - Roach",
    "id": "8",
    "deck": "neutral",
    "row": "close",
    "strength": "3",
    "ability": "",
    "filename": "roach",
    "count": "1"
  },

  // Índice de origem: 10 | Cirilla Fiona Elen Riannon
  {
    "name": "Cirilla Fiona Elen Riannon",
    "id": "9",
    "deck": "neutral",
    "row": "close",
    "strength": "15",
    "ability": "hero",
    "filename": "ciri",
    "count": "1"
  },

  // Índice de origem: 11 | Dandelion
  {
    "name": "Dandelion",
    "id": "10",
    "deck": "neutral",
    "row": "close",
    "strength": "2",
    "ability": "horn",
    "filename": "dandelion",
    "count": "1"
  },

  // Índice de origem: 12 | Mysterious Elf
  {
    "name": "Mysterious Elf",
    "id": "11",
    "deck": "neutral",
    "row": "close",
    "strength": "0",
    "ability": "hero spy",
    "filename": "mysterious_elf",
    "count": "1"
  },

  // Índice de origem: 13 | Emiel Regis Rohellec Terzieff
  {
    "name": "Emiel Regis Rohellec Terzieff",
    "id": "12",
    "deck": "neutral",
    "row": "close",
    "strength": "5",
    "ability": "",
    "filename": "emiel",
    "count": "1"
  },

  // Índice de origem: 14 | Bovine Defense Force
  {
    "name": "Bovine Defense Force",
    "id": "",
    "deck": "neutral",
    "row": "close",
    "strength": "8",
    "ability": "",
    "filename": "chort",
    "count": "0"
  },

  // Índice de origem: 15 | Gaunter O'Dimm
  {
    "name": "Gaunter O'Dimm",
    "id": "",
    "deck": "neutral",
    "row": "siege",
    "strength": "2",
    "ability": "muster",
    "filename": "gaunter_odimm",
    "count": "1"
  },

  // Índice de origem: 16 | Gaunter O'Dimm - Darkness
  {
    "name": "Gaunter O'Dimm - Darkness",
    "id": "",
    "deck": "neutral",
    "row": "ranged",
    "strength": "4",
    "ability": "muster",
    "filename": "gaunter_odimm_darkness",
    "count": "3"
  },

  // Índice de origem: 17 | Geralt of Rivia
  {
    "name": "Geralt of Rivia",
    "id": "12",
    "deck": "neutral",
    "row": "close",
    "strength": "15",
    "ability": "hero muster",
    "filename": "geralt",
    "count": "1"
  },

  // Índice de origem: 18 | Olgierd von Everec
  {
    "name": "Olgierd von Everec",
    "id": "",
    "deck": "neutral",
    "row": "agile",
    "strength": "6",
    "ability": "morale",
    "filename": "olgierd",
    "count": "1"
  },

  // Índice de origem: 19 | Triss Merigold
  {
    "name": "Triss Merigold",
    "id": "13",
    "deck": "neutral",
    "row": "close",
    "strength": "7",
    "ability": "hero",
    "filename": "triss",
    "count": "1"
  },

  // Índice de origem: 20 | Cow
  {
    "name": "Cow",
    "id": "",
    "deck": "neutral",
    "row": "ranged",
    "strength": "0",
    "ability": "avenger",
    "filename": "cow",
    "count": "1"
  },

  // Índice de origem: 21 | Vesemir
  {
    "name": "Vesemir",
    "id": "14",
    "deck": "neutral",
    "row": "close",
    "strength": "6",
    "ability": "",
    "filename": "vesemir",
    "count": "1"
  },

  // Índice de origem: 22 | Villentretenmerth
  {
    "name": "Villentretenmerth",
    "id": "15",
    "deck": "neutral",
    "row": "close",
    "strength": "7",
    "ability": "scorch_c",
    "filename": "villen",
    "count": "1"
  },

  // Índice de origem: 23 | Yennefer of Vengerberg
  {
    "name": "Yennefer of Vengerberg",
    "id": "16",
    "deck": "neutral",
    "row": "ranged",
    "strength": "7",
    "ability": "hero medic",
    "filename": "yennefer",
    "count": "1"
  },

  // Índice de origem: 24 | Zoltan Chivay
  {
    "name": "Zoltan Chivay",
    "id": "17",
    "deck": "neutral",
    "row": "close",
    "strength": "5",
    "ability": "",
    "filename": "zoltan",
    "count": "1"
  },

  // Índice de origem: 25 | Arachas- Behemoth
  {
    "name": "Arachas- Behemoth",
    "id": "18",
    "deck": "monsters",
    "row": "siege",
    "strength": "6",
    "ability": "muster",
    "filename": "arachas_behemoth",
    "count": "1"
  },

  // Índice de origem: 26 | Arachas 
  {
    "name": "Arachas ",
    "id": "19",
    "deck": "monsters",
    "row": "close",
    "strength": "4",
    "ability": "muster",
    "filename": "arachas",
    "count": "1"
  },

  // Índice de origem: 27 | Arachas 
  {
    "name": "Arachas ",
    "id": "20",
    "deck": "monsters",
    "row": "close",
    "strength": "4",
    "ability": "muster",
    "filename": "arachas_1",
    "count": "1"
  },

  // Índice de origem: 28 | Arachas 
  {
    "name": "Arachas ",
    "id": "21",
    "deck": "monsters",
    "row": "close",
    "strength": "4",
    "ability": "muster",
    "filename": "arachas_2",
    "count": "1"
  },

  // Índice de origem: 29 | Grave Hag
  {
    "name": "Grave Hag",
    "id": "22",
    "deck": "monsters",
    "row": "ranged",
    "strength": "5",
    "ability": "",
    "filename": "gravehag",
    "count": "1"
  },

  // Índice de origem: 30 | Ghoul
  {
    "name": "Ghoul",
    "id": "23",
    "deck": "monsters",
    "row": "close",
    "strength": "1",
    "ability": "muster",
    "filename": "ghoul",
    "count": "1"
  },

  // Índice de origem: 31 | Ghoul
  {
    "name": "Ghoul",
    "id": "24",
    "deck": "monsters",
    "row": "close",
    "strength": "1",
    "ability": "muster",
    "filename": "ghoul_1",
    "count": "1"
  },

  // Índice de origem: 32 | Ghoul
  {
    "name": "Ghoul",
    "id": "25",
    "deck": "monsters",
    "row": "close",
    "strength": "1",
    "ability": "muster",
    "filename": "ghoul_2",
    "count": "1"
  },

  // Índice de origem: 33 | Cockatrice
  {
    "name": "Cockatrice",
    "id": "26",
    "deck": "monsters",
    "row": "ranged",
    "strength": "2",
    "ability": "",
    "filename": "cockatrice",
    "count": "1"
  },

  // Índice de origem: 34 | Plague Maiden
  {
    "name": "Plague Maiden",
    "id": "27",
    "deck": "monsters",
    "row": "close",
    "strength": "5",
    "ability": "",
    "filename": "mighty_maiden",
    "count": "1"
  },

  // Índice de origem: 35 | Fiend
  {
    "name": "Fiend",
    "id": "28",
    "deck": "monsters",
    "row": "close",
    "strength": "6",
    "ability": "",
    "filename": "fiend",
    "count": "1"
  },

  // Índice de origem: 36 | Draug
  {
    "name": "Draug",
    "id": "29",
    "deck": "monsters",
    "row": "close",
    "strength": "10",
    "ability": "hero",
    "filename": "draug",
    "count": "1"
  },

  // Índice de origem: 37 | Earth Elemental
  {
    "name": "Earth Elemental",
    "id": "30",
    "deck": "monsters",
    "row": "siege",
    "strength": "6",
    "ability": "",
    "filename": "earth_elemental",
    "count": "1"
  },

  // Índice de origem: 38 | Fire Elemental
  {
    "name": "Fire Elemental",
    "id": "31",
    "deck": "monsters",
    "row": "siege",
    "strength": "6",
    "ability": "",
    "filename": "fire_elemental",
    "count": "1"
  },

  // Índice de origem: 39 | Endrega
  {
    "name": "Endrega",
    "id": "32",
    "deck": "monsters",
    "row": "ranged",
    "strength": "2",
    "ability": "",
    "filename": "endrega",
    "count": "1"
  },

  // Índice de origem: 40 | Eredin - Commander of the Red Riders
  {
    "name": "Eredin - Commander of the Red Riders",
    "id": "33",
    "deck": "monsters",
    "row": "leader",
    "strength": "",
    "ability": "eredin_commander",
    "filename": "eredin_silver",
    "count": "1"
  },

  // Índice de origem: 41 | Eredin - Bringer of Death
  {
    "name": "Eredin - Bringer of Death",
    "id": "34",
    "deck": "monsters",
    "row": "leader",
    "strength": "",
    "ability": "eredin_bringer_of_death",
    "filename": "eredin_bronze",
    "count": "1"
  },

  // Índice de origem: 42 | Eredin - Destroyer of Worlds
  {
    "name": "Eredin - Destroyer of Worlds",
    "id": "35",
    "deck": "monsters",
    "row": "leader",
    "strength": "",
    "ability": "eredin_destroyer",
    "filename": "eredin_gold",
    "count": "1"
  },

  // Índice de origem: 43 | Eredin - King of the Wild Hunt
  {
    "name": "Eredin - King of the Wild Hunt",
    "id": "36",
    "deck": "monsters",
    "row": "leader",
    "strength": "",
    "ability": "eredin_king",
    "filename": "eredin_copper",
    "count": "1"
  },

  // Índice de origem: 44 | Eredin Bréacc Glas - The Treacherous
  {
    "name": "Eredin Bréacc Glas - The Treacherous",
    "id": "",
    "deck": "monsters",
    "row": "leader",
    "strength": "",
    "ability": "eredin_treacherous",
    "filename": "eredin_the_treacherous",
    "count": "1"
  },

  // Índice de origem: 45 | Frightener
  {
    "name": "Frightener",
    "id": "37",
    "deck": "monsters",
    "row": "close",
    "strength": "5",
    "ability": "",
    "filename": "frightener",
    "count": "1"
  },

  // Índice de origem: 46 | Botchling
  {
    "name": "Botchling",
    "id": "38",
    "deck": "monsters",
    "row": "close",
    "strength": "4",
    "ability": "",
    "filename": "poroniec",
    "count": "1"
  },

  // Índice de origem: 47 | Gargoyle
  {
    "name": "Gargoyle",
    "id": "39",
    "deck": "monsters",
    "row": "ranged",
    "strength": "2",
    "ability": "",
    "filename": "gargoyle",
    "count": "1"
  },

  // Índice de origem: 48 | Ice Giant
  {
    "name": "Ice Giant",
    "id": "40",
    "deck": "monsters",
    "row": "siege",
    "strength": "5",
    "ability": "",
    "filename": "frost_giant",
    "count": "1"
  },

  // Índice de origem: 49 | Griffin
  {
    "name": "Griffin",
    "id": "41",
    "deck": "monsters",
    "row": "close",
    "strength": "5",
    "ability": "",
    "filename": "gryffin",
    "count": "1"
  },

  // Índice de origem: 50 | Harpy
  {
    "name": "Harpy",
    "id": "42",
    "deck": "monsters",
    "row": "agile",
    "strength": "2",
    "ability": "",
    "filename": "harpy",
    "count": "1"
  },

  // Índice de origem: 51 | Celaeno Harpy
  {
    "name": "Celaeno Harpy",
    "id": "43",
    "deck": "monsters",
    "row": "agile",
    "strength": "2",
    "ability": "",
    "filename": "celaeno_harpy",
    "count": "1"
  },

  // Índice de origem: 52 | Imlerith
  {
    "name": "Imlerith",
    "id": "44",
    "deck": "monsters",
    "row": "close",
    "strength": "10",
    "ability": "hero",
    "filename": "imlerith",
    "count": "1"
  },

  // Índice de origem: 53 | Kayran
  {
    "name": "Kayran",
    "id": "45",
    "deck": "monsters",
    "row": "agile",
    "strength": "8",
    "ability": "hero morale",
    "filename": "kayran",
    "count": "1"
  },

  // Índice de origem: 54 | Leshen
  {
    "name": "Leshen",
    "id": "46",
    "deck": "monsters",
    "row": "ranged",
    "strength": "10",
    "ability": "hero",
    "filename": "leshen",
    "count": "1"
  },

  // Índice de origem: 55 | Werewolf
  {
    "name": "Werewolf",
    "id": "47",
    "deck": "monsters",
    "row": "close",
    "strength": "5",
    "ability": "",
    "filename": "werewolf",
    "count": "1"
  },

  // Índice de origem: 56 | Crone - AWhispess
  {
    "name": "Crone - AWhispess",
    "id": "48",
    "deck": "monsters",
    "row": "close",
    "strength": "6",
    "ability": "muster",
    "filename": "witch_velen",
    "count": "1"
  },

  // Índice de origem: 57 | Crone - Brewess
  {
    "name": "Crone - Brewess",
    "id": "49",
    "deck": "monsters",
    "row": "close",
    "strength": "6",
    "ability": "muster",
    "filename": "witch_velen_1",
    "count": "1"
  },

  // Índice de origem: 58 | Crone - Weavess
  {
    "name": "Crone - Weavess",
    "id": "50",
    "deck": "monsters",
    "row": "close",
    "strength": "6",
    "ability": "muster",
    "filename": "witch_velen_2",
    "count": "1"
  },

  // Índice de origem: 59 | Nekker
  {
    "name": "Nekker",
    "id": "51",
    "deck": "monsters",
    "row": "close",
    "strength": "2",
    "ability": "muster",
    "filename": "nekker",
    "count": "1"
  },

  // Índice de origem: 60 | Nekker
  {
    "name": "Nekker",
    "id": "52",
    "deck": "monsters",
    "row": "close",
    "strength": "2",
    "ability": "muster",
    "filename": "nekker_1",
    "count": "1"
  },

  // Índice de origem: 61 | Nekker
  {
    "name": "Nekker",
    "id": "53",
    "deck": "monsters",
    "row": "close",
    "strength": "2",
    "ability": "muster",
    "filename": "nekker_2",
    "count": "1"
  },

  // Índice de origem: 62 | Foglet
  {
    "name": "Foglet",
    "id": "54",
    "deck": "monsters",
    "row": "close",
    "strength": "2",
    "ability": "",
    "filename": "fogling",
    "count": "1"
  },

  // Índice de origem: 63 | Toad
  {
    "name": "Toad",
    "id": "",
    "deck": "monsters",
    "row": "ranged",
    "strength": "7",
    "ability": "scorch_r",
    "filename": "toad",
    "count": "1"
  },

  // Índice de origem: 64 | Forktail
  {
    "name": "Forktail",
    "id": "55",
    "deck": "monsters",
    "row": "close",
    "strength": "5",
    "ability": "",
    "filename": "forktail",
    "count": "1"
  },

  // Índice de origem: 65 | Vampire - Ekimmara
  {
    "name": "Vampire - Ekimmara",
    "id": "56",
    "deck": "monsters",
    "row": "close",
    "strength": "4",
    "ability": "muster",
    "filename": "ekkima",
    "count": "1"
  },

  // Índice de origem: 66 | Vampire - Fleder
  {
    "name": "Vampire - Fleder",
    "id": "57",
    "deck": "monsters",
    "row": "close",
    "strength": "4",
    "ability": "muster",
    "filename": "fleder",
    "count": "1"
  },

  // Índice de origem: 67 | Vampire - Garkain
  {
    "name": "Vampire - Garkain",
    "id": "58",
    "deck": "monsters",
    "row": "close",
    "strength": "4",
    "ability": "muster",
    "filename": "garkain",
    "count": "1"
  },

  // Índice de origem: 68 | Vampire - Katakan
  {
    "name": "Vampire - Katakan",
    "id": "",
    "deck": "monsters",
    "row": "close",
    "strength": "5",
    "ability": "muster",
    "filename": "katakan",
    "count": "1"
  },

  // Índice de origem: 69 | Vampire - Bruxa
  {
    "name": "Vampire - Bruxa",
    "id": "59",
    "deck": "monsters",
    "row": "close",
    "strength": "4",
    "ability": "muster",
    "filename": "bruxa",
    "count": "1"
  },

  // Índice de origem: 70 | Wyvern
  {
    "name": "Wyvern",
    "id": "60",
    "deck": "monsters",
    "row": "ranged",
    "strength": "2",
    "ability": "",
    "filename": "wyvern",
    "count": "1"
  },

  // Índice de origem: 71 | Albrich
  {
    "name": "Albrich",
    "id": "61",
    "deck": "nilfgaard",
    "row": "ranged",
    "strength": "2",
    "ability": "",
    "filename": "albrich",
    "count": "1"
  },

  // Índice de origem: 72 | Black Infantry Archer
  {
    "name": "Black Infantry Archer",
    "id": "62",
    "deck": "nilfgaard",
    "row": "ranged",
    "strength": "10",
    "ability": "",
    "filename": "black_archer",
    "count": "1"
  },

  // Índice de origem: 73 | Black Infantry Archer
  {
    "name": "Black Infantry Archer",
    "id": "63",
    "deck": "nilfgaard",
    "row": "ranged",
    "strength": "10",
    "ability": "",
    "filename": "black_archer_1",
    "count": "1"
  },

  // Índice de origem: 74 | Etolian Auxiliary Archers
  {
    "name": "Etolian Auxiliary Archers",
    "id": "64",
    "deck": "nilfgaard",
    "row": "ranged",
    "strength": "1",
    "ability": "medic",
    "filename": "archer_support",
    "count": "1"
  },

  // Índice de origem: 75 | Etolian Auxiliary Archers
  {
    "name": "Etolian Auxiliary Archers",
    "id": "65",
    "deck": "nilfgaard",
    "row": "ranged",
    "strength": "1",
    "ability": "medic",
    "filename": "archer_support_1",
    "count": "1"
  },

  // Índice de origem: 76 | Assire var Anahid
  {
    "name": "Assire var Anahid",
    "id": "66",
    "deck": "nilfgaard",
    "row": "ranged",
    "strength": "6",
    "ability": "",
    "filename": "assire",
    "count": "1"
  },

  // Índice de origem: 77 | Nausicaa Cavalry Rider
  {
    "name": "Nausicaa Cavalry Rider",
    "id": "67",
    "deck": "nilfgaard",
    "row": "close",
    "strength": "2",
    "ability": "bond",
    "filename": "nauzicaa",
    "count": "1"
  },

  // Índice de origem: 78 | Nausicaa Cavalry Rider
  {
    "name": "Nausicaa Cavalry Rider",
    "id": "68",
    "deck": "nilfgaard",
    "row": "close",
    "strength": "2",
    "ability": "bond",
    "filename": "nauzicaa_1",
    "count": "1"
  },

  // Índice de origem: 79 | Nausicaa Cavalry Rider
  {
    "name": "Nausicaa Cavalry Rider",
    "id": "69",
    "deck": "nilfgaard",
    "row": "close",
    "strength": "2",
    "ability": "bond",
    "filename": "nauzicaa_2",
    "count": "1"
  },

  // Índice de origem: 80 | Impera Brigade Guard
  {
    "name": "Impera Brigade Guard",
    "id": "70",
    "deck": "nilfgaard",
    "row": "close",
    "strength": "3",
    "ability": "bond",
    "filename": "imperal_brigade",
    "count": "1"
  },

  // Índice de origem: 81 | Impera Brigade Guard
  {
    "name": "Impera Brigade Guard",
    "id": "71",
    "deck": "nilfgaard",
    "row": "close",
    "strength": "3",
    "ability": "bond",
    "filename": "imperal_brigade_1",
    "count": "1"
  },

  // Índice de origem: 82 | Impera Brigade Guard
  {
    "name": "Impera Brigade Guard",
    "id": "72",
    "deck": "nilfgaard",
    "row": "close",
    "strength": "3",
    "ability": "bond",
    "filename": "imperal_brigade_2",
    "count": "1"
  },

  // Índice de origem: 83 | Impera Brigade Guard
  {
    "name": "Impera Brigade Guard",
    "id": "73",
    "deck": "nilfgaard",
    "row": "close",
    "strength": "3",
    "ability": "bond",
    "filename": "imperal_brigade_3",
    "count": "1"
  },

  // Índice de origem: 84 | Cahir Mawr Dyffryn aep Ceallach
  {
    "name": "Cahir Mawr Dyffryn aep Ceallach",
    "id": "74",
    "deck": "nilfgaard",
    "row": "close",
    "strength": "6",
    "ability": "",
    "filename": "cahir",
    "count": "1"
  },

  // Índice de origem: 85 | Cynthia
  {
    "name": "Cynthia",
    "id": "75",
    "deck": "nilfgaard",
    "row": "ranged",
    "strength": "4",
    "ability": "",
    "filename": "cynthia",
    "count": "1"
  },

  // Índice de origem: 86 | Emhyr var Emreis - His Imperial Majesty
  {
    "name": "Emhyr var Emreis - His Imperial Majesty",
    "id": "76",
    "deck": "nilfgaard",
    "row": "leader",
    "strength": "",
    "ability": "emhyr_imperial",
    "filename": "emhyr_silver",
    "count": "1"
  },

  // Índice de origem: 87 | Emhyr var Emreis - Emperor of Nilfgaard
  {
    "name": "Emhyr var Emreis - Emperor of Nilfgaard",
    "id": "77",
    "deck": "nilfgaard",
    "row": "leader",
    "strength": "",
    "ability": "emhyr_emperor",
    "filename": "emhyr_copper",
    "count": "1"
  },

  // Índice de origem: 88 | Emhyr var Emreis - the White Flame
  {
    "name": "Emhyr var Emreis - the White Flame",
    "id": "78",
    "deck": "nilfgaard",
    "row": "leader",
    "strength": "",
    "ability": "emhyr_whiteflame",
    "filename": "emhyr_bronze",
    "count": "1"
  },

  // Índice de origem: 89 | Emhyr var Emreis - The Relentless
  {
    "name": "Emhyr var Emreis - The Relentless",
    "id": "79",
    "deck": "nilfgaard",
    "row": "leader",
    "strength": "",
    "ability": "emhyr_relentless",
    "filename": "emhyr_gold",
    "count": "1"
  },

  // Índice de origem: 90 | Emhyr var Emreis - Invader of the North
  {
    "name": "Emhyr var Emreis - Invader of the North",
    "id": "",
    "deck": "nilfgaard",
    "row": "leader",
    "strength": "",
    "ability": "emhyr_invader",
    "filename": "emhyr_invader_of_the_north",
    "count": "1"
  },

  // Índice de origem: 91 | Siege Engineer
  {
    "name": "Siege Engineer",
    "id": "80",
    "deck": "nilfgaard",
    "row": "siege",
    "strength": "6",
    "ability": "",
    "filename": "siege_engineer",
    "count": "1"
  },

  // Índice de origem: 92 | Zerrikanian Fire Scorpion
  {
    "name": "Zerrikanian Fire Scorpion",
    "id": "81",
    "deck": "nilfgaard",
    "row": "siege",
    "strength": "5",
    "ability": "",
    "filename": "zerri",
    "count": "1"
  },

  // Índice de origem: 93 | Heavy Zerrikanian Fire Scorpion
  {
    "name": "Heavy Zerrikanian Fire Scorpion",
    "id": "82",
    "deck": "nilfgaard",
    "row": "siege",
    "strength": "10",
    "ability": "",
    "filename": "heavy_zerri",
    "count": "1"
  },

  // Índice de origem: 94 | Fringilla Vigo
  {
    "name": "Fringilla Vigo",
    "id": "83",
    "deck": "nilfgaard",
    "row": "ranged",
    "strength": "6",
    "ability": "",
    "filename": "fringilla",
    "count": "1"
  },

  // Índice de origem: 95 | Young Emissary
  {
    "name": "Young Emissary",
    "id": "84",
    "deck": "nilfgaard",
    "row": "close",
    "strength": "5",
    "ability": "bond",
    "filename": "young_emissary",
    "count": "1"
  },

  // Índice de origem: 96 | Young Emissary
  {
    "name": "Young Emissary",
    "id": "85",
    "deck": "nilfgaard",
    "row": "close",
    "strength": "5",
    "ability": "bond",
    "filename": "young_emissary_1",
    "count": "1"
  },

  // Índice de origem: 97 | Letho of Gulet
  {
    "name": "Letho of Gulet",
    "id": "86",
    "deck": "nilfgaard",
    "row": "close",
    "strength": "10",
    "ability": "hero",
    "filename": "letho",
    "count": "1"
  },

  // Índice de origem: 98 | Rotten Mangonel
  {
    "name": "Rotten Mangonel",
    "id": "87",
    "deck": "nilfgaard",
    "row": "siege",
    "strength": "3",
    "ability": "",
    "filename": "rotten",
    "count": "1"
  },

  // Índice de origem: 99 | Menno Coehoorn
  {
    "name": "Menno Coehoorn",
    "id": "88",
    "deck": "nilfgaard",
    "row": "close",
    "strength": "10",
    "ability": "hero medic",
    "filename": "menno",
    "count": "1"
  },

  // Índice de origem: 100 | Morteisen
  {
    "name": "Morteisen",
    "id": "89",
    "deck": "nilfgaard",
    "row": "close",
    "strength": "3",
    "ability": "",
    "filename": "morteisen",
    "count": "1"
  },

  // Índice de origem: 101 | Morvran Voorhis
  {
    "name": "Morvran Voorhis",
    "id": "90",
    "deck": "nilfgaard",
    "row": "siege",
    "strength": "10",
    "ability": "hero",
    "filename": "moorvran",
    "count": "1"
  },

  // Índice de origem: 102 | Puttkammer
  {
    "name": "Puttkammer",
    "id": "91",
    "deck": "nilfgaard",
    "row": "ranged",
    "strength": "3",
    "ability": "",
    "filename": "puttkammer",
    "count": "1"
  },

  // Índice de origem: 103 | Siege Technician
  {
    "name": "Siege Technician",
    "id": "92",
    "deck": "nilfgaard",
    "row": "siege",
    "strength": "0",
    "ability": "medic",
    "filename": "siege_support",
    "count": "1"
  },

  // Índice de origem: 104 | Renuald aep Matsen
  {
    "name": "Renuald aep Matsen",
    "id": "93",
    "deck": "nilfgaard",
    "row": "ranged",
    "strength": "5",
    "ability": "",
    "filename": "renuald",
    "count": "1"
  },

  // Índice de origem: 105 | Shilard Fitz-Oesterlen
  {
    "name": "Shilard Fitz-Oesterlen",
    "id": "94",
    "deck": "nilfgaard",
    "row": "close",
    "strength": "7",
    "ability": "spy",
    "filename": "shilard",
    "count": "1"
  },

  // Índice de origem: 106 | Stefan Skellen
  {
    "name": "Stefan Skellen",
    "id": "95",
    "deck": "nilfgaard",
    "row": "close",
    "strength": "9",
    "ability": "spy",
    "filename": "stefan",
    "count": "1"
  },

  // Índice de origem: 107 | Sweers
  {
    "name": "Sweers",
    "id": "96",
    "deck": "nilfgaard",
    "row": "ranged",
    "strength": "2",
    "ability": "",
    "filename": "sweers",
    "count": "1"
  },

  // Índice de origem: 108 | Rainfarn
  {
    "name": "Rainfarn",
    "id": "97",
    "deck": "nilfgaard",
    "row": "close",
    "strength": "4",
    "ability": "",
    "filename": "rainfarn",
    "count": "1"
  },

  // Índice de origem: 109 | Tibor Eggebracht
  {
    "name": "Tibor Eggebracht",
    "id": "98",
    "deck": "nilfgaard",
    "row": "ranged",
    "strength": "10",
    "ability": "hero",
    "filename": "tibor",
    "count": "1"
  },

  // Índice de origem: 110 | Vanhemar
  {
    "name": "Vanhemar",
    "id": "99",
    "deck": "nilfgaard",
    "row": "ranged",
    "strength": "4",
    "ability": "",
    "filename": "vanhemar",
    "count": "1"
  },

  // Índice de origem: 111 | Vattier de Rideaux
  {
    "name": "Vattier de Rideaux",
    "id": "100",
    "deck": "nilfgaard",
    "row": "close",
    "strength": "4",
    "ability": "spy",
    "filename": "vattier",
    "count": "1"
  },

  // Índice de origem: 112 | Vreemde
  {
    "name": "Vreemde",
    "id": "101",
    "deck": "nilfgaard",
    "row": "close",
    "strength": "2",
    "ability": "",
    "filename": "vreemde",
    "count": "1"
  },

  // Índice de origem: 113 | Ballista
  {
    "name": "Ballista",
    "id": "102",
    "deck": "realms",
    "row": "siege",
    "strength": "6",
    "ability": "",
    "filename": "ballista",
    "count": "1"
  },

  // Índice de origem: 114 | Ballista
  {
    "name": "Ballista",
    "id": "103",
    "deck": "realms",
    "row": "siege",
    "strength": "6",
    "ability": "",
    "filename": "ballista_1",
    "count": "1"
  },

  // Índice de origem: 115 | Crinfrid Reavers Dragon Hunter
  {
    "name": "Crinfrid Reavers Dragon Hunter",
    "id": "104",
    "deck": "realms",
    "row": "ranged",
    "strength": "5",
    "ability": "bond",
    "filename": "crinfrid",
    "count": "1"
  },

  // Índice de origem: 116 | Crinfrid Reavers Dragon Hunter
  {
    "name": "Crinfrid Reavers Dragon Hunter",
    "id": "105",
    "deck": "realms",
    "row": "ranged",
    "strength": "5",
    "ability": "bond",
    "filename": "crinfrid_1",
    "count": "1"
  },

  // Índice de origem: 117 | Crinfrid Reavers Dragon Hunter
  {
    "name": "Crinfrid Reavers Dragon Hunter",
    "id": "106",
    "deck": "realms",
    "row": "ranged",
    "strength": "5",
    "ability": "bond",
    "filename": "crinfrid_2",
    "count": "1"
  },

  // Índice de origem: 118 | Catapult
  {
    "name": "Catapult",
    "id": "107",
    "deck": "realms",
    "row": "siege",
    "strength": "8",
    "ability": "bond",
    "filename": "catapult",
    "count": "1"
  },

  // Índice de origem: 119 | Catapult
  {
    "name": "Catapult",
    "id": "108",
    "deck": "realms",
    "row": "siege",
    "strength": "8",
    "ability": "bond",
    "filename": "catapult_1",
    "count": "1"
  },

  // Índice de origem: 120 | Blue Stripes Commando
  {
    "name": "Blue Stripes Commando",
    "id": "109",
    "deck": "realms",
    "row": "close",
    "strength": "4",
    "ability": "bond",
    "filename": "blue_stripes",
    "count": "1"
  },

  // Índice de origem: 121 | Blue Stripes Commando
  {
    "name": "Blue Stripes Commando",
    "id": "110",
    "deck": "realms",
    "row": "close",
    "strength": "4",
    "ability": "bond",
    "filename": "blue_stripes_1",
    "count": "1"
  },

  // Índice de origem: 122 | Blue Stripes Commando
  {
    "name": "Blue Stripes Commando",
    "id": "111",
    "deck": "realms",
    "row": "close",
    "strength": "4",
    "ability": "bond",
    "filename": "blue_stripes_2",
    "count": "1"
  },

  // Índice de origem: 123 | Dethmold
  {
    "name": "Dethmold",
    "id": "112",
    "deck": "realms",
    "row": "ranged",
    "strength": "6",
    "ability": "",
    "filename": "dethmold",
    "count": "1"
  },

  // Índice de origem: 124 | Kaedweni Siege Expert
  {
    "name": "Kaedweni Siege Expert",
    "id": "113",
    "deck": "realms",
    "row": "siege",
    "strength": "1",
    "ability": "morale",
    "filename": "kaedwen_siege",
    "count": "1"
  },

  // Índice de origem: 125 | Kaedweni Siege Expert
  {
    "name": "Kaedweni Siege Expert",
    "id": "114",
    "deck": "realms",
    "row": "siege",
    "strength": "1",
    "ability": "morale",
    "filename": "kaedwen_siege_1",
    "count": "1"
  },

  // Índice de origem: 126 | Kaedweni Siege Expert
  {
    "name": "Kaedweni Siege Expert",
    "id": "115",
    "deck": "realms",
    "row": "siege",
    "strength": "1",
    "ability": "morale",
    "filename": "kaedwen_siege_2",
    "count": "1"
  },

  // Índice de origem: 127 | Esterad Thyssen
  {
    "name": "Esterad Thyssen",
    "id": "116",
    "deck": "realms",
    "row": "close",
    "strength": "10",
    "ability": "hero",
    "filename": "esterad",
    "count": "1"
  },

  // Índice de origem: 128 | Foltest - King of Temeria
  {
    "name": "Foltest - King of Temeria",
    "id": "117",
    "deck": "realms",
    "row": "leader",
    "strength": "",
    "ability": "foltest_king",
    "filename": "foltest_silver",
    "count": "1"
  },

  // Índice de origem: 129 | Foltest - Lord Commander of the North
  {
    "name": "Foltest - Lord Commander of the North",
    "id": "118",
    "deck": "realms",
    "row": "leader",
    "strength": "",
    "ability": "foltest_lord",
    "filename": "foltest_gold",
    "count": "1"
  },

  // Índice de origem: 130 | Foltest - The Siegemaster
  {
    "name": "Foltest - The Siegemaster",
    "id": "119",
    "deck": "realms",
    "row": "leader",
    "strength": "",
    "ability": "foltest_siegemaster",
    "filename": "foltest_copper",
    "count": "1"
  },

  // Índice de origem: 131 | Foltest - The Steel-Forged
  {
    "name": "Foltest - The Steel-Forged",
    "id": "120",
    "deck": "realms",
    "row": "leader",
    "strength": "",
    "ability": "foltest_steelforged",
    "filename": "foltest_bronze",
    "count": "1"
  },

  // Índice de origem: 132 | Foltest - Son of Medell
  {
    "name": "Foltest - Son of Medell",
    "id": "",
    "deck": "realms",
    "row": "leader",
    "strength": "",
    "ability": "foltest_son",
    "filename": "foltest_son_of_medell",
    "count": "1"
  },

  // Índice de origem: 133 | John Natalis
  {
    "name": "John Natalis",
    "id": "121",
    "deck": "realms",
    "row": "close",
    "strength": "10",
    "ability": "hero",
    "filename": "natalis",
    "count": "1"
  },

  // Índice de origem: 134 | Keira Metz
  {
    "name": "Keira Metz",
    "id": "122",
    "deck": "realms",
    "row": "ranged",
    "strength": "5",
    "ability": "",
    "filename": "keira",
    "count": "1"
  },

  // Índice de origem: 135 | Dun Banner Medic
  {
    "name": "Dun Banner Medic",
    "id": "123",
    "deck": "realms",
    "row": "siege",
    "strength": "5",
    "ability": "medic",
    "filename": "banner_nurse",
    "count": "1"
  },

  // Índice de origem: 136 | Philippa Eilhart
  {
    "name": "Philippa Eilhart",
    "id": "124",
    "deck": "realms",
    "row": "ranged",
    "strength": "10",
    "ability": "hero",
    "filename": "philippa",
    "count": "1"
  },

  // Índice de origem: 137 | Poor Fucking Infantry
  {
    "name": "Poor Fucking Infantry",
    "id": "125",
    "deck": "realms",
    "row": "close",
    "strength": "1",
    "ability": "bond",
    "filename": "poor_infantry",
    "count": "1"
  },

  // Índice de origem: 138 | Poor Fucking Infantry
  {
    "name": "Poor Fucking Infantry",
    "id": "126",
    "deck": "realms",
    "row": "close",
    "strength": "1",
    "ability": "bond",
    "filename": "poor_infantry_1",
    "count": "1"
  },

  // Índice de origem: 139 | Poor Fucking Infantry
  {
    "name": "Poor Fucking Infantry",
    "id": "127",
    "deck": "realms",
    "row": "close",
    "strength": "1",
    "ability": "bond",
    "filename": "poor_infantry_2",
    "count": "1"
  },

  // Índice de origem: 140 | Prince Stennis
  {
    "name": "Prince Stennis",
    "id": "128",
    "deck": "realms",
    "row": "close",
    "strength": "5",
    "ability": "spy",
    "filename": "stennis",
    "count": "1"
  },

  // Índice de origem: 141 | Sabrina Glevissig
  {
    "name": "Sabrina Glevissig",
    "id": "129",
    "deck": "realms",
    "row": "ranged",
    "strength": "4",
    "ability": "",
    "filename": "sabrina",
    "count": "1"
  },

  // Índice de origem: 142 | Sheldon Skaggs
  {
    "name": "Sheldon Skaggs",
    "id": "130",
    "deck": "realms",
    "row": "ranged",
    "strength": "4",
    "ability": "",
    "filename": "sheldon",
    "count": "1"
  },

  // Índice de origem: 143 | Siegfried of Denesle
  {
    "name": "Siegfried of Denesle",
    "id": "131",
    "deck": "realms",
    "row": "close",
    "strength": "5",
    "ability": "",
    "filename": "siegfried",
    "count": "1"
  },

  // Índice de origem: 144 | Sigismund Dijkstra
  {
    "name": "Sigismund Dijkstra",
    "id": "132",
    "deck": "realms",
    "row": "close",
    "strength": "4",
    "ability": "spy",
    "filename": "dijkstra",
    "count": "1"
  },

  // Índice de origem: 145 | Síle de Tansarville
  {
    "name": "Síle de Tansarville",
    "id": "133",
    "deck": "realms",
    "row": "ranged",
    "strength": "5",
    "ability": "",
    "filename": "sheala",
    "count": "1"
  },

  // Índice de origem: 146 | Redanian Foot Soldier
  {
    "name": "Redanian Foot Soldier",
    "id": "134",
    "deck": "realms",
    "row": "close",
    "strength": "1",
    "ability": "",
    "filename": "redania",
    "count": "1"
  },

  // Índice de origem: 147 | Redanian Foot Soldier
  {
    "name": "Redanian Foot Soldier",
    "id": "135",
    "deck": "realms",
    "row": "close",
    "strength": "1",
    "ability": "",
    "filename": "redania_1",
    "count": "1"
  },

  // Índice de origem: 148 | Thaler
  {
    "name": "Thaler",
    "id": "136",
    "deck": "realms",
    "row": "siege",
    "strength": "1",
    "ability": "spy",
    "filename": "thaler",
    "count": "1"
  },

  // Índice de origem: 149 | Siege Tower
  {
    "name": "Siege Tower",
    "id": "137",
    "deck": "realms",
    "row": "siege",
    "strength": "6",
    "ability": "",
    "filename": "siege_tower",
    "count": "1"
  },

  // Índice de origem: 150 | Trebuchet
  {
    "name": "Trebuchet",
    "id": "138",
    "deck": "realms",
    "row": "siege",
    "strength": "6",
    "ability": "",
    "filename": "trebuchet",
    "count": "1"
  },

  // Índice de origem: 151 | Trebuchet
  {
    "name": "Trebuchet",
    "id": "139",
    "deck": "realms",
    "row": "siege",
    "strength": "6",
    "ability": "",
    "filename": "trebuchet_1",
    "count": "1"
  },

  // Índice de origem: 152 | Vernon Roche
  {
    "name": "Vernon Roche",
    "id": "140",
    "deck": "realms",
    "row": "close",
    "strength": "10",
    "ability": "hero",
    "filename": "vernon",
    "count": "1"
  },

  // Índice de origem: 153 | Ves
  {
    "name": "Ves",
    "id": "141",
    "deck": "realms",
    "row": "close",
    "strength": "5",
    "ability": "",
    "filename": "ves",
    "count": "1"
  },

  // Índice de origem: 154 | Yarpen Zigrin
  {
    "name": "Yarpen Zigrin",
    "id": "142",
    "deck": "realms",
    "row": "close",
    "strength": "2",
    "ability": "",
    "filename": "yarpen",
    "count": "1"
  },

  // Índice de origem: 155 | Dwarven Skirmisher
  {
    "name": "Dwarven Skirmisher",
    "id": "143",
    "deck": "scoiatael",
    "row": "close",
    "strength": "3",
    "ability": "muster",
    "filename": "dwarf",
    "count": "1"
  },

  // Índice de origem: 156 | Dwarven Skirmisher
  {
    "name": "Dwarven Skirmisher",
    "id": "144",
    "deck": "scoiatael",
    "row": "close",
    "strength": "3",
    "ability": "muster",
    "filename": "dwarf_1",
    "count": "1"
  },

  // Índice de origem: 157 | Dwarven Skirmisher
  {
    "name": "Dwarven Skirmisher",
    "id": "145",
    "deck": "scoiatael",
    "row": "close",
    "strength": "3",
    "ability": "muster",
    "filename": "dwarf_2",
    "count": "1"
  },

  // Índice de origem: 158 | Dol Blathanna Archer
  {
    "name": "Dol Blathanna Archer",
    "id": "146",
    "deck": "scoiatael",
    "row": "ranged",
    "strength": "4",
    "ability": "",
    "filename": "dol_archer",
    "count": "1"
  },

  // Índice de origem: 159 | Barclay Els
  {
    "name": "Barclay Els",
    "id": "147",
    "deck": "scoiatael",
    "row": "agile",
    "strength": "6",
    "ability": "",
    "filename": "barclay",
    "count": "1"
  },

  // Índice de origem: 160 | Dol Blathanna Scout
  {
    "name": "Dol Blathanna Scout",
    "id": "148",
    "deck": "scoiatael",
    "row": "agile",
    "strength": "6",
    "ability": "",
    "filename": "dol_infantry",
    "count": "1"
  },

  // Índice de origem: 161 | Dol Blathanna Scout
  {
    "name": "Dol Blathanna Scout",
    "id": "149",
    "deck": "scoiatael",
    "row": "agile",
    "strength": "6",
    "ability": "",
    "filename": "dol_infantry_1",
    "count": "1"
  },

  // Índice de origem: 162 | Dol Blathanna Scout
  {
    "name": "Dol Blathanna Scout",
    "id": "150",
    "deck": "scoiatael",
    "row": "agile",
    "strength": "6",
    "ability": "",
    "filename": "dol_infantry_2",
    "count": "1"
  },

  // Índice de origem: 163 | Vrihedd Brigade Veteran
  {
    "name": "Vrihedd Brigade Veteran",
    "id": "151",
    "deck": "scoiatael",
    "row": "agile",
    "strength": "5",
    "ability": "",
    "filename": "vrihedd_brigade",
    "count": "1"
  },

  // Índice de origem: 164 | Vrihedd Brigade Veteran
  {
    "name": "Vrihedd Brigade Veteran",
    "id": "152",
    "deck": "scoiatael",
    "row": "agile",
    "strength": "5",
    "ability": "",
    "filename": "vrihedd_brigade_1",
    "count": "1"
  },

  // Índice de origem: 165 | Vrihedd Brigade Recruit
  {
    "name": "Vrihedd Brigade Recruit",
    "id": "153",
    "deck": "scoiatael",
    "row": "ranged",
    "strength": "4",
    "ability": "",
    "filename": "vrihedd_cadet",
    "count": "1"
  },

  // Índice de origem: 166 | Ciaran aep Easnillien
  {
    "name": "Ciaran aep Easnillien",
    "id": "154",
    "deck": "scoiatael",
    "row": "agile",
    "strength": "3",
    "ability": "",
    "filename": "ciaran",
    "count": "1"
  },

  // Índice de origem: 167 | Mahakaman Defender
  {
    "name": "Mahakaman Defender",
    "id": "155",
    "deck": "scoiatael",
    "row": "close",
    "strength": "5",
    "ability": "",
    "filename": "mahakam",
    "count": "1"
  },

  // Índice de origem: 168 | Mahakaman Defender
  {
    "name": "Mahakaman Defender",
    "id": "156",
    "deck": "scoiatael",
    "row": "close",
    "strength": "5",
    "ability": "",
    "filename": "mahakam_1",
    "count": "1"
  },

  // Índice de origem: 169 | Mahakaman Defender
  {
    "name": "Mahakaman Defender",
    "id": "157",
    "deck": "scoiatael",
    "row": "close",
    "strength": "5",
    "ability": "",
    "filename": "mahakam_2",
    "count": "1"
  },

  // Índice de origem: 170 | Mahakaman Defender
  {
    "name": "Mahakaman Defender",
    "id": "158",
    "deck": "scoiatael",
    "row": "close",
    "strength": "5",
    "ability": "",
    "filename": "mahakam_3",
    "count": "1"
  },

  // Índice de origem: 171 | Mahakaman Defender
  {
    "name": "Mahakaman Defender",
    "id": "159",
    "deck": "scoiatael",
    "row": "close",
    "strength": "5",
    "ability": "",
    "filename": "mahakam_4",
    "count": "1"
  },

  // Índice de origem: 172 | Dennis Cranmer
  {
    "name": "Dennis Cranmer",
    "id": "160",
    "deck": "scoiatael",
    "row": "close",
    "strength": "6",
    "ability": "",
    "filename": "dennis",
    "count": "1"
  },

  // Índice de origem: 173 | Eithné
  {
    "name": "Eithné",
    "id": "161",
    "deck": "scoiatael",
    "row": "ranged",
    "strength": "10",
    "ability": "hero",
    "filename": "eithne",
    "count": "1"
  },

  // Índice de origem: 174 | Elven Skirmisher
  {
    "name": "Elven Skirmisher",
    "id": "162",
    "deck": "scoiatael",
    "row": "ranged",
    "strength": "2",
    "ability": "muster",
    "filename": "elf_skirmisher",
    "count": "1"
  },

  // Índice de origem: 175 | Elven Skirmisher
  {
    "name": "Elven Skirmisher",
    "id": "163",
    "deck": "scoiatael",
    "row": "ranged",
    "strength": "2",
    "ability": "muster",
    "filename": "elf_skirmisher_1",
    "count": "1"
  },

  // Índice de origem: 176 | Elven Skirmisher
  {
    "name": "Elven Skirmisher",
    "id": "164",
    "deck": "scoiatael",
    "row": "ranged",
    "strength": "2",
    "ability": "muster",
    "filename": "elf_skirmisher_2",
    "count": "1"
  },

  // Índice de origem: 177 | Filavandrel aen Fidhail
  {
    "name": "Filavandrel aen Fidhail",
    "id": "165",
    "deck": "scoiatael",
    "row": "agile",
    "strength": "6",
    "ability": "",
    "filename": "filavandrel",
    "count": "1"
  },

  // Índice de origem: 178 | Francesca Findabair - Queen of Dol Blathanna
  {
    "name": "Francesca Findabair - Queen of Dol Blathanna",
    "id": "166",
    "deck": "scoiatael",
    "row": "leader",
    "strength": "",
    "ability": "francesca_queen",
    "filename": "francesca_silver",
    "count": "1"
  },

  // Índice de origem: 179 | Francesca Findabair - the Beautiful
  {
    "name": "Francesca Findabair - the Beautiful",
    "id": "167",
    "deck": "scoiatael",
    "row": "leader",
    "strength": "",
    "ability": "francesca_beautiful",
    "filename": "francesca_gold",
    "count": "1"
  },

  // Índice de origem: 180 | Francesca Findabair - Daisy of the Valley
  {
    "name": "Francesca Findabair - Daisy of the Valley",
    "id": "168",
    "deck": "scoiatael",
    "row": "leader",
    "strength": "",
    "ability": "francesca_daisy",
    "filename": "francesca_copper",
    "count": "1"
  },

  // Índice de origem: 181 | Francesca Findabair - Pureblood Elf
  {
    "name": "Francesca Findabair - Pureblood Elf",
    "id": "169",
    "deck": "scoiatael",
    "row": "leader",
    "strength": "",
    "ability": "francesca_pureblood",
    "filename": "francesca_bronze",
    "count": "1"
  },

  // Índice de origem: 182 | Francesca Findabair - Hope of the Aen Seidhe
  {
    "name": "Francesca Findabair - Hope of the Aen Seidhe",
    "id": "",
    "deck": "scoiatael",
    "row": "leader",
    "strength": "",
    "ability": "francesca_hope",
    "filename": "francesca_hope_of_the_aen_seidhe",
    "count": "1"
  },

  // Índice de origem: 183 | Ida Emean aep Sivney
  {
    "name": "Ida Emean aep Sivney",
    "id": "170",
    "deck": "scoiatael",
    "row": "ranged",
    "strength": "6",
    "ability": "",
    "filename": "ida",
    "count": "1"
  },

  // Índice de origem: 184 | Iorveth
  {
    "name": "Iorveth",
    "id": "171",
    "deck": "scoiatael",
    "row": "ranged",
    "strength": "10",
    "ability": "hero",
    "filename": "iorveth",
    "count": "1"
  },

  // Índice de origem: 185 | Isengrim Faoiltiarna
  {
    "name": "Isengrim Faoiltiarna",
    "id": "172",
    "deck": "scoiatael",
    "row": "ranged",
    "strength": "10",
    "ability": "hero morale",
    "filename": "isengrim",
    "count": "1"
  },

  // Índice de origem: 186 | Havekar Healer
  {
    "name": "Havekar Healer",
    "id": "173",
    "deck": "scoiatael",
    "row": "ranged",
    "strength": "0",
    "ability": "medic",
    "filename": "havekar_nurse",
    "count": "1"
  },

  // Índice de origem: 187 | Havekar Healer
  {
    "name": "Havekar Healer",
    "id": "174",
    "deck": "scoiatael",
    "row": "ranged",
    "strength": "0",
    "ability": "medic",
    "filename": "havekar_nurse_1",
    "count": "1"
  },

  // Índice de origem: 188 | Havekar Healer
  {
    "name": "Havekar Healer",
    "id": "175",
    "deck": "scoiatael",
    "row": "ranged",
    "strength": "0",
    "ability": "medic",
    "filename": "havekar_nurse_2",
    "count": "1"
  },

  // Índice de origem: 189 | Milva
  {
    "name": "Milva",
    "id": "176",
    "deck": "scoiatael",
    "row": "ranged",
    "strength": "10",
    "ability": "morale",
    "filename": "milva",
    "count": "1"
  },

  // Índice de origem: 190 | Havekar Smuggler
  {
    "name": "Havekar Smuggler",
    "id": "177",
    "deck": "scoiatael",
    "row": "close",
    "strength": "5",
    "ability": "muster",
    "filename": "havekar_support",
    "count": "1"
  },

  // Índice de origem: 191 | Havekar Smuggler
  {
    "name": "Havekar Smuggler",
    "id": "178",
    "deck": "scoiatael",
    "row": "close",
    "strength": "5",
    "ability": "muster",
    "filename": "havekar_support_1",
    "count": "1"
  },

  // Índice de origem: 192 | Havekar Smuggler
  {
    "name": "Havekar Smuggler",
    "id": "179",
    "deck": "scoiatael",
    "row": "close",
    "strength": "5",
    "ability": "muster",
    "filename": "havekar_support_2",
    "count": "1"
  },

  // Índice de origem: 193 | Riordain
  {
    "name": "Riordain",
    "id": "180",
    "deck": "scoiatael",
    "row": "ranged",
    "strength": "1",
    "ability": "",
    "filename": "riordain",
    "count": "1"
  },

  // Índice de origem: 194 | Saesenthessis
  {
    "name": "Saesenthessis",
    "id": "181",
    "deck": "scoiatael",
    "row": "ranged",
    "strength": "10",
    "ability": "hero",
    "filename": "saskia",
    "count": "1"
  },

  // Índice de origem: 195 | Schirru
  {
    "name": "Schirru",
    "id": "",
    "deck": "scoiatael",
    "row": "siege",
    "strength": "8",
    "ability": "scorch_s",
    "filename": "schirru",
    "count": "1"
  },

  // Índice de origem: 196 | Toruviel
  {
    "name": "Toruviel",
    "id": "182",
    "deck": "scoiatael",
    "row": "ranged",
    "strength": "2",
    "ability": "",
    "filename": "toruviel",
    "count": "1"
  },

  // Índice de origem: 197 | Yaevinn
  {
    "name": "Yaevinn",
    "id": "183",
    "deck": "scoiatael",
    "row": "agile",
    "strength": "6",
    "ability": "",
    "filename": "yaevinn",
    "count": "1"
  },

  // Índice de origem: 198 | Clan Tordarroch Armorsmith
  {
    "name": "Clan Tordarroch Armorsmith",
    "id": "",
    "deck": "skellige",
    "row": "close",
    "strength": "4",
    "ability": "",
    "filename": "tordarroch",
    "count": "1"
  },

  // Índice de origem: 199 | Ermion
  {
    "name": "Ermion",
    "id": "",
    "deck": "skellige",
    "row": "ranged",
    "strength": "8",
    "ability": "hero mardroeme",
    "filename": "ermion",
    "count": "1"
  },

  // Índice de origem: 200 | Clan Brokvar Archer
  {
    "name": "Clan Brokvar Archer",
    "id": "",
    "deck": "skellige",
    "row": "ranged",
    "strength": "6",
    "ability": "",
    "filename": "brokva_archer",
    "count": "3"
  },

  // Índice de origem: 201 | Clan Heymaey Skald
  {
    "name": "Clan Heymaey Skald",
    "id": "",
    "deck": "skellige",
    "row": "close",
    "strength": "4",
    "ability": "",
    "filename": "heymaey",
    "count": "1"
  },

  // Índice de origem: 202 | Berserker
  {
    "name": "Berserker",
    "id": "",
    "deck": "skellige",
    "row": "close",
    "strength": "4",
    "ability": "berserker",
    "filename": "berserker",
    "count": "1"
  },

  // Índice de origem: 203 | Young Berserker
  {
    "name": "Young Berserker",
    "id": "",
    "deck": "skellige",
    "row": "ranged",
    "strength": "2",
    "ability": "berserker",
    "filename": "young_berserker",
    "count": "3"
  },

  // Índice de origem: 204 | Birna Bran
  {
    "name": "Birna Bran",
    "id": "",
    "deck": "skellige",
    "row": "close",
    "strength": "2",
    "ability": "medic",
    "filename": "birna",
    "count": "1"
  },

  // Índice de origem: 205 | Cerys
  {
    "name": "Cerys",
    "id": "",
    "deck": "skellige",
    "row": "close",
    "strength": "10",
    "ability": "hero muster",
    "filename": "cerys",
    "count": "1"
  },

  // Índice de origem: 206 | Donar an Hindar
  {
    "name": "Donar an Hindar",
    "id": "",
    "deck": "skellige",
    "row": "close",
    "strength": "4",
    "ability": "",
    "filename": "donar",
    "count": "1"
  },

  // Índice de origem: 207 | Cerys - Clan Drummond Shield Maiden
  {
    "name": "Cerys - Clan Drummond Shield Maiden",
    "id": "",
    "deck": "skellige",
    "row": "close",
    "strength": "4",
    "ability": "bond",
    "filename": "shield_maiden",
    "count": "1"
  },

  // Índice de origem: 208 | Cerys - Clan Drummond Shield Maiden
  {
    "name": "Cerys - Clan Drummond Shield Maiden",
    "id": "",
    "deck": "skellige",
    "row": "close",
    "strength": "4",
    "ability": "bond",
    "filename": "shield_maiden_1",
    "count": "1"
  },

  // Índice de origem: 209 | Cerys - Clan Drummond Shield Maiden
  {
    "name": "Cerys - Clan Drummond Shield Maiden",
    "id": "",
    "deck": "skellige",
    "row": "close",
    "strength": "4",
    "ability": "bond",
    "filename": "shield_maiden_2",
    "count": "1"
  },

  // Índice de origem: 210 | War Longship
  {
    "name": "War Longship",
    "id": "",
    "deck": "skellige",
    "row": "siege",
    "strength": "6",
    "ability": "bond",
    "filename": "war_longship",
    "count": "3"
  },

  // Índice de origem: 211 | Light Longship
  {
    "name": "Light Longship",
    "id": "",
    "deck": "skellige",
    "row": "ranged",
    "strength": "4",
    "ability": "muster",
    "filename": "light_longship",
    "count": "3"
  },

  // Índice de origem: 212 | Draig Bon-Dhu
  {
    "name": "Draig Bon-Dhu",
    "id": "",
    "deck": "skellige",
    "row": "siege",
    "strength": "2",
    "ability": "horn",
    "filename": "draig",
    "count": "1"
  },

  // Índice de origem: 213 | Clan an Craite Warrior
  {
    "name": "Clan an Craite Warrior",
    "id": "",
    "deck": "skellige",
    "row": "close",
    "strength": "6",
    "ability": "bond",
    "filename": "craite_warrior",
    "count": "3"
  },

  // Índice de origem: 214 | Hemdall
  {
    "name": "Hemdall",
    "id": "",
    "deck": "skellige",
    "row": "close",
    "strength": "11",
    "ability": "hero",
    "filename": "hemdall",
    "count": "0"
  },

  // Índice de origem: 215 | Hjalmar
  {
    "name": "Hjalmar",
    "id": "",
    "deck": "skellige",
    "row": "ranged",
    "strength": "10",
    "ability": "hero",
    "filename": "hjalmar",
    "count": "1"
  },

  // Índice de origem: 216 | Holger Blackhand
  {
    "name": "Holger Blackhand",
    "id": "",
    "deck": "skellige",
    "row": "siege",
    "strength": "4",
    "ability": "",
    "filename": "holger",
    "count": "1"
  },

  // Índice de origem: 217 | Transformed Young Vildkaarl
  {
    "name": "Transformed Young Vildkaarl",
    "id": "",
    "deck": "skellige",
    "row": "ranged",
    "strength": "8",
    "ability": "bond",
    "filename": "young_vildkaarl",
    "count": "0"
  },

  // Índice de origem: 218 | Kambi
  {
    "name": "Kambi",
    "id": "",
    "deck": "skellige",
    "row": "close",
    "strength": "0",
    "ability": "avenger_kambi",
    "filename": "kambi",
    "count": "1"
  },

  // Índice de origem: 219 | Madman Lugos
  {
    "name": "Madman Lugos",
    "id": "",
    "deck": "skellige",
    "row": "close",
    "strength": "6",
    "ability": "",
    "filename": "madmad_lugos",
    "count": "1"
  },

  // Índice de origem: 220 | Blueboy Lugos
  {
    "name": "Blueboy Lugos",
    "id": "",
    "deck": "skellige",
    "row": "close",
    "strength": "6",
    "ability": "",
    "filename": "blueboy",
    "count": "1"
  },

  // Índice de origem: 221 | Olaf
  {
    "name": "Olaf",
    "id": "",
    "deck": "skellige",
    "row": "agile",
    "strength": "12",
    "ability": "morale",
    "filename": "olaf",
    "count": "1"
  },

  // Índice de origem: 222 | Clan Dimun Pirate
  {
    "name": "Clan Dimun Pirate",
    "id": "",
    "deck": "skellige",
    "row": "ranged",
    "strength": "6",
    "ability": "scorch",
    "filename": "dimun_pirate",
    "count": "1"
  },

  // Índice de origem: 223 | Svanrige
  {
    "name": "Svanrige",
    "id": "",
    "deck": "skellige",
    "row": "close",
    "strength": "4",
    "ability": "",
    "filename": "svanrige",
    "count": "1"
  },

  // Índice de origem: 224 | Udalryk
  {
    "name": "Udalryk",
    "id": "",
    "deck": "skellige",
    "row": "close",
    "strength": "4",
    "ability": "",
    "filename": "udalryk",
    "count": "1"
  },

  // Índice de origem: 225 | Transformed Vildkaarl
  {
    "name": "Transformed Vildkaarl",
    "id": "",
    "deck": "skellige",
    "row": "close",
    "strength": "14",
    "ability": "morale",
    "filename": "vildkaarl",
    "count": "0"
  },

  // Índice de origem: 226 | Alzur
  {
    "name": "Alzur",
    "id": "184",
    "deck": "neutral",
    "row": "ranged",
    "strength": "6",
    "ability": "",
    "filename": "alzur",
    "count": "1"
  },

  // Índice de origem: 227 | Eskel
  {
    "name": "Eskel",
    "id": "185",
    "deck": "neutral",
    "row": "close",
    "strength": "6",
    "ability": "",
    "filename": "eskel",
    "count": "1"
  },

  // Índice de origem: 228 | Eyck of Denesle
  {
    "name": "Eyck of Denesle",
    "id": "186",
    "deck": "neutral",
    "row": "close",
    "strength": "3",
    "ability": "",
    "filename": "eyck",
    "count": "1"
  },

  // Índice de origem: 229 | Lambert
  {
    "name": "Lambert",
    "id": "187",
    "deck": "neutral",
    "row": "close",
    "strength": "6",
    "ability": "",
    "filename": "lambert",
    "count": "1"
  },

  // Índice de origem: 230 | Operator
  {
    "name": "Operator",
    "id": "188",
    "deck": "neutral",
    "row": "ranged",
    "strength": "4",
    "ability": "",
    "filename": "operator",
    "count": "1"
  },

  // Índice de origem: 231 | Barghest
  {
    "name": "Barghest",
    "id": "189",
    "deck": "monsters",
    "row": "close",
    "strength": "5",
    "ability": "",
    "filename": "barghest",
    "count": "1"
  },

  // Índice de origem: 232 | Caranthir
  {
    "name": "Caranthir",
    "id": "",
    "deck": "monsters",
    "row": "ranged",
    "strength": "10",
    "ability": "hero muster",
    "filename": "caranthir",
    "count": "1"
  },

  // Índice de origem: 233 | Caranthir - AWild Hunt Rider
  {
    "name": "Caranthir - AWild Hunt Rider",
    "id": "",
    "deck": "monsters",
    "row": "close",
    "strength": "5",
    "ability": "muster",
    "filename": "wild_hunt",
    "count": "1"
  },

  // Índice de origem: 234 | Caranthir - BWild Hunt Rider
  {
    "name": "Caranthir - BWild Hunt Rider",
    "id": "",
    "deck": "monsters",
    "row": "close",
    "strength": "5",
    "ability": "muster",
    "filename": "wild_hunt_1",
    "count": "1"
  },

  // Índice de origem: 235 | Caranthir - CWild Hunt Rider
  {
    "name": "Caranthir - CWild Hunt Rider",
    "id": "",
    "deck": "monsters",
    "row": "close",
    "strength": "5",
    "ability": "muster",
    "filename": "wild_hunt_2",
    "count": "1"
  },

  // Índice de origem: 236 | Cyclops
  {
    "name": "Cyclops",
    "id": "190",
    "deck": "monsters",
    "row": "siege",
    "strength": "5",
    "ability": "",
    "filename": "cyclops",
    "count": "1"
  },

  // Índice de origem: 237 | Succubus
  {
    "name": "Succubus",
    "id": "191",
    "deck": "monsters",
    "row": "close",
    "strength": "5",
    "ability": "",
    "filename": "succubus",
    "count": "1"
  },

  // Índice de origem: 238 | Vampire - Alp
  {
    "name": "Vampire - Alp",
    "id": "192",
    "deck": "monsters",
    "row": "close",
    "strength": "4",
    "ability": "muster",
    "filename": "alp",
    "count": "1"
  },

  // Índice de origem: 239 | Dettlaff Superior Vampire
  {
    "name": "Dettlaff Superior Vampire",
    "id": "193",
    "deck": "monsters",
    "row": "agile",
    "strength": "8",
    "ability": "scorch_agile",
    "filename": "dettlaff",
    "count": "1"
  },

  // Índice de origem: 240 | Yghern
  {
    "name": "Yghern",
    "id": "194",
    "deck": "monsters",
    "row": "close",
    "strength": "6",
    "ability": "",
    "filename": "yghern",
    "count": "1"
  },

  // Índice de origem: 241 | Anna Henrietta
  {
    "name": "Anna Henrietta",
    "id": "176",
    "deck": "nilfgaard",
    "row": "ranged",
    "strength": "7",
    "ability": "hero",
    "filename": "anna",
    "count": "1"
  },

  // Índice de origem: 242 | Ard Feainn Crossbowman
  {
    "name": "Ard Feainn Crossbowman",
    "id": "196",
    "deck": "nilfgaard",
    "row": "ranged",
    "strength": "4",
    "ability": "bond",
    "filename": "crossbowman",
    "count": "1"
  },

  // Índice de origem: 243 | Ard Feainn Crossbowman
  {
    "name": "Ard Feainn Crossbowman",
    "id": "197",
    "deck": "nilfgaard",
    "row": "ranged",
    "strength": "4",
    "ability": "bond",
    "filename": "crossbowman_1",
    "count": "1"
  },

  // Índice de origem: 244 | Witcher - Auckes
  {
    "name": "Witcher - Auckes",
    "id": "198",
    "deck": "nilfgaard",
    "row": "close",
    "strength": "6",
    "ability": "muster",
    "filename": "auckes",
    "count": "1"
  },

  // Índice de origem: 245 | Witcher - Serrit
  {
    "name": "Witcher - Serrit",
    "id": "199",
    "deck": "nilfgaard",
    "row": "close",
    "strength": "6",
    "ability": "muster",
    "filename": "serrit",
    "count": "1"
  },

  // Índice de origem: 246 | Damien de la Tour
  {
    "name": "Damien de la Tour",
    "id": "200",
    "deck": "nilfgaard",
    "row": "close",
    "strength": "6",
    "ability": "",
    "filename": "damien",
    "count": "1"
  },

  // Índice de origem: 247 | Combat Engineer
  {
    "name": "Combat Engineer",
    "id": "201",
    "deck": "nilfgaard",
    "row": "siege",
    "strength": "4",
    "ability": "morale",
    "filename": "engineer",
    "count": "1"
  },

  // Índice de origem: 248 | Hefty Helge
  {
    "name": "Hefty Helge",
    "id": "202",
    "deck": "nilfgaard",
    "row": "siege",
    "strength": "5",
    "ability": "",
    "filename": "hefty_helge",
    "count": "1"
  },

  // Índice de origem: 249 | Rience
  {
    "name": "Rience",
    "id": "203",
    "deck": "nilfgaard",
    "row": "ranged",
    "strength": "7",
    "ability": "spy",
    "filename": "rience",
    "count": "1"
  },

  // Índice de origem: 250 | Vilgefortz
  {
    "name": "Vilgefortz",
    "id": "204",
    "deck": "nilfgaard",
    "row": "ranged",
    "strength": "8",
    "ability": "scorch_r",
    "filename": "vilgefortz",
    "count": "1"
  },

  // Índice de origem: 251 | Battering Ram
  {
    "name": "Battering Ram",
    "id": "205",
    "deck": "realms",
    "row": "siege",
    "strength": "4",
    "ability": "",
    "filename": "battering_ram",
    "count": "1"
  },

  // Índice de origem: 252 | Redanian Elite
  {
    "name": "Redanian Elite",
    "id": "206",
    "deck": "realms",
    "row": "close",
    "strength": "4",
    "ability": "bond",
    "filename": "redanian_elite",
    "count": "1"
  },

  // Índice de origem: 253 | Redanian Elite
  {
    "name": "Redanian Elite",
    "id": "207",
    "deck": "realms",
    "row": "close",
    "strength": "4",
    "ability": "bond",
    "filename": "redanian_elite_1",
    "count": "1"
  },

  // Índice de origem: 254 | Temerian Infantry
  {
    "name": "Temerian Infantry",
    "id": "208",
    "deck": "realms",
    "row": "close",
    "strength": "2",
    "ability": "bond",
    "filename": "temerian_infantry",
    "count": "1"
  },

  // Índice de origem: 255 | Temerian Infantry
  {
    "name": "Temerian Infantry",
    "id": "209",
    "deck": "realms",
    "row": "close",
    "strength": "2",
    "ability": "bond",
    "filename": "temerian_infantry_1",
    "count": "1"
  },

  // Índice de origem: 256 | Temerian Infantry
  {
    "name": "Temerian Infantry",
    "id": "210",
    "deck": "realms",
    "row": "close",
    "strength": "2",
    "ability": "bond",
    "filename": "temerian_infantry_2",
    "count": "1"
  },

  // Índice de origem: 257 | Meve
  {
    "name": "Meve",
    "id": "211",
    "deck": "realms",
    "row": "close",
    "strength": "7",
    "ability": "morale",
    "filename": "meve",
    "count": "1"
  },

  // Índice de origem: 258 | Priscilla
  {
    "name": "Priscilla",
    "id": "212",
    "deck": "realms",
    "row": "ranged",
    "strength": "1",
    "ability": "horn",
    "filename": "priscilla",
    "count": "1"
  },

  // Índice de origem: 259 | Radovid
  {
    "name": "Radovid",
    "id": "213",
    "deck": "realms",
    "row": "close",
    "strength": "8",
    "ability": "hero",
    "filename": "radovid",
    "count": "1"
  },

  // Índice de origem: 260 | Shani
  {
    "name": "Shani",
    "id": "214",
    "deck": "realms",
    "row": "siege",
    "strength": "5",
    "ability": "medic",
    "filename": "shani",
    "count": "1"
  },

  // Índice de origem: 261 | Aelirenn
  {
    "name": "Aelirenn",
    "id": "215",
    "deck": "scoiatael",
    "row": "close",
    "strength": "5",
    "ability": "morale",
    "filename": "aelirenn",
    "count": "1"
  },

  // Índice de origem: 262 | Aglais
  {
    "name": "Aglais",
    "id": "216",
    "deck": "scoiatael",
    "row": "ranged",
    "strength": "4",
    "ability": "medic",
    "filename": "aglais",
    "count": "1"
  },

  // Índice de origem: 263 | Angus Bri Cri
  {
    "name": "Angus Bri Cri",
    "id": "217",
    "deck": "scoiatael",
    "row": "close",
    "strength": "3",
    "ability": "spy",
    "filename": "angus",
    "count": "1"
  },

  // Índice de origem: 264 | Braenn
  {
    "name": "Braenn",
    "id": "218",
    "deck": "scoiatael",
    "row": "ranged",
    "strength": "5",
    "ability": "",
    "filename": "braenn",
    "count": "1"
  },

  // Índice de origem: 265 | Eldain
  {
    "name": "Eldain",
    "id": "219",
    "deck": "scoiatael",
    "row": "agile",
    "strength": "6",
    "ability": "",
    "filename": "eldain",
    "count": "1"
  },

  // Índice de origem: 266 | Blue Mountain Elf
  {
    "name": "Blue Mountain Elf",
    "id": "220",
    "deck": "scoiatael",
    "row": "agile",
    "strength": "4",
    "ability": "spy",
    "filename": "blue_mountain",
    "count": "1"
  },

  // Índice de origem: 267 | Gezras of Leyda
  {
    "name": "Gezras of Leyda",
    "id": "221",
    "deck": "scoiatael",
    "row": "close",
    "strength": "6",
    "ability": "",
    "filename": "gezras",
    "count": "1"
  },

  // Índice de origem: 268 | Dol Blathanna Sentry
  {
    "name": "Dol Blathanna Sentry",
    "id": "222",
    "deck": "scoiatael",
    "row": "close",
    "strength": "5",
    "ability": "morale",
    "filename": "sentry",
    "count": "1"
  },

  // Índice de origem: 269 | Morenn
  {
    "name": "Morenn",
    "id": "223",
    "deck": "scoiatael",
    "row": "ranged",
    "strength": "5",
    "ability": "horn",
    "filename": "morenn",
    "count": "1"
  },

  // Índice de origem: 270 | The Great Oak
  {
    "name": "The Great Oak",
    "id": "224",
    "deck": "scoiatael",
    "row": "siege",
    "strength": "10",
    "ability": "hero scorch",
    "filename": "oak",
    "count": "1"
  },

  // Índice de origem: 271 | Clan Drummond Berserker
  {
    "name": "Clan Drummond Berserker",
    "id": "225",
    "deck": "skellige",
    "row": "close",
    "strength": "5",
    "ability": "berserker",
    "filename": "drummond_berserker",
    "count": "1"
  },

  // Índice de origem: 272 | Coral
  {
    "name": "Coral",
    "id": "226",
    "deck": "skellige",
    "row": "ranged",
    "strength": "6",
    "ability": "",
    "filename": "coral",
    "count": "1"
  },

  // Índice de origem: 273 | Gremist
  {
    "name": "Gremist",
    "id": "227",
    "deck": "skellige",
    "row": "ranged",
    "strength": "6",
    "ability": "",
    "filename": "gremist",
    "count": "1"
  },

  // Índice de origem: 274 | Harald the Cripple
  {
    "name": "Harald the Cripple",
    "id": "228",
    "deck": "skellige",
    "row": "close",
    "strength": "10",
    "ability": "hero medic",
    "filename": "harald",
    "count": "1"
  },

  // Índice de origem: 275 | Knut the Callous
  {
    "name": "Knut the Callous",
    "id": "229",
    "deck": "skellige",
    "row": "close",
    "strength": "7",
    "ability": "",
    "filename": "knut",
    "count": "1"
  },

  // Índice de origem: 276 | Melusine
  {
    "name": "Melusine",
    "id": "230",
    "deck": "skellige",
    "row": "close",
    "strength": "7",
    "ability": "",
    "filename": "melusine",
    "count": "1"
  },

  // Índice de origem: 277 | An Craite Raider
  {
    "name": "An Craite Raider",
    "id": "231",
    "deck": "skellige",
    "row": "close",
    "strength": "5",
    "ability": "bond",
    "filename": "raider",
    "count": "2"
  },

  // Índice de origem: 278 | Svalblod
  {
    "name": "Svalblod",
    "id": "232",
    "deck": "skellige",
    "row": "close",
    "strength": "8",
    "ability": "scorch",
    "filename": "svalblod",
    "count": "1"
  },

  // Índice de origem: 279 | Bear Abomination
  {
    "name": "Bear Abomination",
    "id": "235",
    "deck": "skellige",
    "row": "close",
    "strength": "10",
    "ability": "",
    "filename": "abomination",
    "count": "0"
  },

  // Índice de origem: 280 | Crach an Craite
  {
    "name": "Crach an Craite",
    "id": "",
    "deck": "skellige",
    "row": "leader",
    "strength": "",
    "ability": "crach_an_craite",
    "filename": "crach_an_craite",
    "count": "0"
  },

  // Índice de origem: 281 | King Bran
  {
    "name": "King Bran",
    "id": "",
    "deck": "skellige",
    "row": "leader",
    "strength": "",
    "ability": "king_bran",
    "filename": "king_bran",
    "count": "0"
  }
];

/*
MODELO PARA UMA NOVA FICHA — copie para dentro do array acima e preencha.
Não cole este modelo como objeto ativo sem substituir os valores de exemplo.

  {
    "name": "PREENCHER NOME",
    "id": "",
    "deck": "PREENCHER FACÇÃO",
    "row": "PREENCHER FILEIRA",
    "strength": "0",
    "ability": "",
    "filename": "PREENCHER NOME DA IMAGEM",
    "count": "1"
  }

Antes de usar no jogo: validar facção/fileira, implementar habilidades novas,
verificar imagens e revisar as referências afetadas pela ordem do array.
*/
