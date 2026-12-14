"use strict"

var ability_dict = {
	clear: {
		name: "Tempo Claro",
		description: "Remove os efeitos de todas as Cartas de Clima (Chuva Torrencial, Frio Congelante, Névoa Impenetrável e Tempestade de Skellige)."
	},
	frost: {
		name: "Frio Congelante",
		description: "Define para 1 a força de todas as Cartas de Combate Corporal para ambos os jogadores."
	},
	fog: {
		name: "Névoa Impenetrável",
		description: "Define para 1 a força de todas as Cartas de Combate à Distância para ambos os jogadores."
	},
	rain: {
		name: "Chuva Torrencial",
		description: "Define para 1 a força de todas as Cartas de Cerco para ambos os jogadores."
	},
	storm: {
		name: "Tempestade de Skellige",
		description: "Define para 1 a força de todas as Cartas de Combate à Distância e de Cerco para ambos os jogadores."
	},
	hero: {
		name: "Herói",
		description: "Não é afetada por quaisquer cartas especiais ou habilidades."
	},
	decoy: {
		name: "Isca",
		description: "Troque por uma carta no campo de batalha para botá-la na sua mão novamente."
	},
	horn: {
		name: "Corneta do Comandante",
		description: "Duplica a força de todas as Cartas de Unidade nessa fileira. Limite de 1 por fileira.",
		placed: async card => {
			if (card.isSpecial()) {
				sfx.play("hability_horn");
				await sleep(1250);
			} else await card.animate("horn");
		}
	},
	mardroeme: {
		name: "Mardroeme",
		description: "Ativa a transformação de todas as cartas de berserker que estiverem na mesma fileira.",
		placed: async (card, row) => {
			sfx.play("hability_mardroeme");
			const berserkers = row.findCards(c => c.abilities.includes("berserker"));
			await Promise.all([
				sleep(2000),
				...berserkers.map(c => ability_dict.berserker.placed(c, row))
			]);
		}
	},
	berserker: {
		name: "Berserker",
		description: "Transforma-se em um urso quando uma carta de mardroeme estiver na mesma fileira.",
		placed: async (card, row) => {
			if (row.effects.mardroeme === 0)
				return;
			row.removeCard(card);
			let cardId;
			if (card.name.indexOf("Young") !== -1) {
				cardId = 217;
			} else if (card.name.indexOf("Clan") !== -1) {
				cardId = 279;
			} else {
				cardId = 225;
			}
			const transformed = new Card(card_dict[cardId], card.holder);
			row.placeCard(transformed);
			sfx.play("hability_berserker");
			await Promise.all([row.resolvePlacement(transformed), sleep(2300)]);
		}
	},
	scorch: {
		name: "Queimar",
		description: "Descarte depois de jogar. Mata a(s) carta(s) mais forte(s) no campo de batalha.",
		activated: card => ability_dict["scorch"].placed(card, undefined, card.holder.hand),
		placed: async (card, _row, hand) => {
			const rows = board.row.map(row => [row, row.maxUnits(card)]).filter(([, units]) => units.length);
			const maxPower = Math.max(...rows.map(([, units]) => units[0].power));
			const targets = rows.filter(([, units]) => units[0].power === maxPower)
				.flatMap(([row, units]) => units.map(unit => ({card: unit, source: row})));
			
			if (targets.length || hand) sfx.play("hability_scorch");
			const animated = targets.length ? targets.map(target => target.card) : hand ? [card] : [];
			await Promise.all(animated.map(unit => unit.animate("scorch", true, false)));
			if (hand) targets.push({card, source: hand});
			await Promise.all(targets.map(({card, source}) => board.toGrave(card, source, 200)));
		}
	},
	scorch_c: {
		name: "Queimar - Combate Corporal",
		description: "Destrói a(s) unidade(s) de Combate Corporal mais fortes, do lado do inimigo, se a força combinada de todas as suas unidades de Combate Corporal for 10 ou mais.",
		placed: async (card) => {
			await board.getRow(card, "close", card.holder.opponent()).scorch();
		}
	},
	scorch_r: {
		name: "Queimar - Combate à Distância",
		description: "Destrói a(s) unidade(s) de Combate à Distância mais fortes, do lado do inimigo, se a força combinada de todas as suas unidades de Combate à Distância for 10 ou mais.",
		placed: async (card) => {
			await board.getRow(card, "ranged", card.holder.opponent()).scorch();
		}
	},
	scorch_s: {
		name: "Queimar - Cerco",
		description: "Destrói a(s) unidade(s) de Cerco mais fortes, do lado do inimigo, se a força combinada de todas as suas unidades de Cerco for 10 ou mais.",
		placed: async (card) => {
			await board.getRow(card, "siege", card.holder.opponent()).scorch();
		}
	},
	scorch_agile: {
		name: "Queimar - Fileira",
		description: "Destrói a(s) unidade(s) mais fortes na mesma fileira dessa carta, do lado do inimigo, se a força combinada de todas as suas unidades nessa fileira for 10 ou mais.",
		placed: async (card, row) => {
			// 'row' is the Row instance where the card was placed (on its owner's side).
			// Determine whether it was placed in the close or ranged row and call the
			// corresponding scorch handler (reuse scorch_c / scorch_r implementation).
			try {
				const closeRow = board.getRow(card, "close", card.holder);
				const rangedRow = board.getRow(card, "ranged", card.holder);
				if (row === closeRow) {
					await ability_dict["scorch_c"].placed(card);
				} else if (row === rangedRow) {
					await ability_dict["scorch_r"].placed(card);
				} else {
					// Fallback: if for some reason 'row' is not provided, use card.row property.
					if (card.row === "close")
						await ability_dict["scorch_c"].placed(card);
					else if (card.row === "ranged")
						await ability_dict["scorch_r"].placed(card);
				}
			} catch (e) {
				console.error("scorch_agile placed error:", e);
			}
		}
	},
	agile: {
		name:"Ágil", 
		description: "Pode ser colocada na fileira do Combate Corporal ou do Combate à Distância. Não pode ser movida depois de ter sido colocada."
	},
	muster: {
		name:"Coragem", 
		description: "Encontre quaisquer cartas com o mesmo nome no seu baralho e use-as imediatamente.",
		placed: async (card) => {
			let i = card.name.indexOf('-');
			let cardName = i === -1 ?  card.name : card.name.substring(0, i);
			let pred = c => c.name.startsWith(cardName);
			const {hand, deck} = card.holder;
			if (!hand.cards.some(pred) && !deck.cards.some(pred)) return;
			await card.animate("muster");
			const units = [...hand.getCards(pred).map(unit => [hand, unit]),
				...deck.getCards(pred).map(unit => [deck, unit])];
			await Promise.all([
				sleep(2400), // 400 ms to enter the rows, then 2000 ms before the next play.
				...units.map(([source, unit]) => board.addCardToRow(unit, unit.row, unit.holder, source, 400))
			]);
		}
	},
	spy: {
		name: "Espião",
		description: "Coloque no campo de batalha do seu oponente (conta para o total do seu oponente) e compre duas cartas do seu baralho.",
		placed: async (card) => {
			if (card.hero) {
				await Promise.all([card.animate("spy", true, true, false), sleep(2500)]);
			} else {
				await card.animate("spy");
				await sleep(800);
			}
			await card.holder.deck.drawMany(card.holder.hand, 2, {duration: 300});
			card.holder = card.holder.opponent();
		}
	},
	medic: {
		name: "Médico",
		description: "Escolha uma carta da sua pilha de descarte e jogue-a imediatamente (exceto Heróis e Cartas Especiais).",
		placed: async (card) => {
			let grave = board.getRow(card, "grave", card.holder);
			let units = card.holder.grave.findCards(c => c.isUnit() && !c.recoveryReserved);
			if (units.length <= 0)
				return;
			let wrapper = {card : null};
			if (game.randomRespawn) {
				 wrapper.card = grave.findCardsRandom(c => c.isUnit() && !c.recoveryReserved)[0];
			} else if (card.holder.controller instanceof ControllerAI)
				wrapper.card =  card.holder.controller.medic(card, grave);
			else
				await ui.queueCarousel(card.holder.grave, 1, (c, i) => wrapper.card=c.cards[i], c => c.isUnit() && !c.recoveryReserved, true);
			const res = wrapper.card;
			if (!res || !grave.cards.includes(res))
				return;
			await grave.animateMedic(res);
			await board.revive(res, grave, 250);
		}
	},
	morale: {
		name: "Aumento de Moral",
		description: "Adiciona +1 a todas as unidades na fileira (exceto a si mesmo).",
		placed: async card => await card.animate("morale")
	},
	bond: {
		name: "Elo Forte",
		description: "Coloque-a ao lado de uma carta com o mesmo nome para duplicar a força de ambas.",
		placed: async card => {
			let bonds = board.getRow(card, card.row, card.holder).findCards(c => c.name === card.name);
			if (bonds.length > 1) {
				sfx.play("hability_bond");
				await Promise.all(bonds.map(c=>c.animate("bond",true,true,false)));
			}
		}
	},
	avenger: {
		name: "Invocar Vingador",
		description: "Ao ser enviada do campo de batalha para o descarte, invoca no início da próxima rodada uma nova poderosa Carta de Unidade para tomar seu lugar.",
		discarded: async (card) => {
			game.pendingAvengers.push(async () => {
				sfx.play("hability_avenger_cow");
				let bdf = new Card(card_dict[14], card.holder);
				bdf.removed.push(() => setTimeout(() => {
					if (bdf.holder.grave.cards.includes(bdf)) bdf.holder.grave.removeCard(bdf);
				},1001));
				await board.addCardToRow(bdf, "close", card.holder);
			});
		},
		weight: () => 50
	},
	avenger_kambi: {
		name: "Invocar Vingador",
		description: "Ao ser enviada do campo de batalha para o descarte, invoca no início da próxima rodada uma nova poderosa Carta de Unidade para tomar seu lugar.",
		discarded: async card => {
			game.pendingAvengers.push(async () => {
				let bdf = new Card(card_dict[214], card.holder);
				bdf.removed.push(() => setTimeout(() => {
					if (bdf.holder.grave.cards.includes(bdf)) bdf.holder.grave.removeCard(bdf);
				},1001));
				await board.addCardToRow(bdf, "close", card.holder);
			});
		},
		weight: () => 50
	},
	foltest_king: {
		description: "Pegue uma carta de Névoa Impenetrável do seu baralho e jogue-a imediatamente.",
		activated: async card => {
			let out = card.holder.deck.findCard(c => c.name === "Impenetrable Fog");
			if (out)
				await out.autoplay(card.holder.deck);
		},
		weight: (card, ai) => ai.weightWeatherFromDeck(card, "fog")
	},
	foltest_lord: {
		description: "Elimina qualquer efeito de clima (das cartas Frio Congelante, Chuva Torrencial, Névoa Impenetrável ou Tempestade de Skellige) em jogo.",
		activated: async () => await weather.clearWeather(),
		weight: (card, ai) =>  ai.weightCard( {row:"weather", name:"Clear Weather"} )
	},
	foltest_siegemaster: {
		description: "Duplica a força de todas as suas unidades de Cerco (a menos que a Corneta do Comandante esteja presente na linha).",
		activated: async card => await board.getRow(card, "siege", card.holder).leaderHorn(),
		weight: (card, ai) => ai.weightHornRow(card, board.getRow(card, "siege", card.holder))
	},
	foltest_steelforged: {
		description: "Destrói a(s) unidade(s) de Cerco mais fortes do inimigo, se a força combinada de todas as suas unidades de Cerco for 10 ou mais.",
		activated: async card => await ability_dict["scorch_s"].placed(card),
		weight: (card, ai, max) => ai.weightScorchRow(card, max, "siege")
	},
	foltest_son: {
		description: "Destrói a(s) unidade(s) de Combate à Distância mais fortes do inimigo, se a força combinada de todas as suas unidades de Combate à Distância for 10 ou mais.",
		activated: async card => await ability_dict["scorch_r"].placed(card),
		weight: (card, ai, max) => ai.weightScorchRow(card, max, "ranged")
	},
	emhyr_imperial: {
		description: "Pegue uma carta de Chuva Torrencial do seu baralho e jogue-a imediatamente.",
		activated: async card => {
			let out = card.holder.deck.findCard(c => c.name === "Torrential Rain");
			if (out)
				await out.autoplay(card.holder.deck);
		},
		weight: (card, ai) => ai.weightWeatherFromDeck(card, "rain")
	},
	emhyr_emperor: {
		description: "Veja 3 cartas aleatórias da mão do seu oponente.",
		activated: async card => {
			if (card.holder.controller instanceof ControllerAI)
				return;
			let container = new CardContainer();
			container.cards = card.holder.opponent().hand.findCardsRandom(() => true, 3);
			Carousel.curr.cancel();
			await ui.viewCardsInContainer(container);
		},
		weight: card => {
			let count = card.holder.opponent().hand.cards.length;
			return count === 0 ? 0 : Math.max(10, 10 * (8 - count));
		}
	},
	emhyr_whiteflame: {
		description: "Cancela a habilidade do Líder do seu oponente."
	},
	emhyr_relentless: {
		description: "Compre uma carta da pilha de descarte do seu oponente.",
		activated: async card => {
			let grave = board.getRow(card, "grave", card.holder.opponent());
			if (grave.findCards(c => c.isUnit() && !c.recoveryReserved).length === 0)
				return;
			if (card.holder.controller instanceof ControllerAI) {
				const newCard = card.holder.controller.medic(card, grave);
				if (!newCard || !grave.cards.includes(newCard))
					return;
				newCard.holder = card.holder;
				await board.toHand(newCard, grave);
				return;
			}
			Carousel.curr?.cancel();
			await ui.queueCarousel(grave, 1, async (c,i) => {
				const newCard = c.cards[i];
				if (!newCard)
					return;
				newCard.holder = card.holder;
				await board.toHand(newCard, grave);
			}, c => c.isUnit() && !c.recoveryReserved, true);
		},
		weight: (card, ai, max, data) => ai.weightMedic(data, Math.max(0, ...card.holder.opponent().grave.findCards(c => c.isUnit() && !c.recoveryReserved).map(c => c.power)), card.holder.opponent())
	},
	emhyr_invader: {
		description: "Habilidades que retornarem uma unidade ao campo de batalha retornarão uma unidade aleatória. Afeta ambos os jogadores.",
		gameStart: () => game.randomRespawn = true
	},
	eredin_commander: {
		description: "Duplica a força de todas as suas unidades de Combate Corporal (a menos que a Corneta do Comandante esteja presente na linha).",
		activated: async card => await board.getRow(card, "close", card.holder).leaderHorn(),
		weight: (card, ai) => ai.weightHornRow(card, board.getRow(card, "close", card.holder))
	},
	eredin_bringer_of_death: {
		name: "Eredin : Bringer of Death",
		description: "Recupere uma carta da sua pilha de descarte para a sua mão.",
		activated: async card => {
			let newCard;
			if (card.holder.controller instanceof ControllerAI) {
				newCard = card.holder.controller.medic(card, card.holder.grave)
			} else {
				Carousel.curr.exit();
				await ui.queueCarousel(card.holder.grave, 1, (c,i) => newCard = c.cards[i], c => c.isUnit() && !c.recoveryReserved, false, false);
			}
			if (newCard)
				await board.toHand(newCard, card.holder.grave);
		},
		weight: (card, ai, max, data) => ai.weightMedic(data, Math.max(0, ...card.holder.grave.findCards(c => c.isUnit() && !c.recoveryReserved).map(c => c.power)), card.holder)
	},
	eredin_destroyer: {
		description: "Descarte 2 cartas e compre 1 carta de sua escolha do seu baralho.",
		activated: async (card) => {
			let hand = board.getRow(card, "hand", card.holder);
			let deck = board.getRow(card, "deck", card.holder);
			if (card.holder.controller instanceof ControllerAI) {
				const ai = card.holder.controller;
				const cards = ai.discardOrder(card).slice(0, 2).filter(c => c.basePower < 7);
				if (cards.length < 2 || deck.cards.length === 0)
					return;
				const max = ai.getMaximums(), data = ai.getBoardData();
				const choice = deck.cards.reduce((best, c) =>
					ai.weightCard(c, max, data) > ai.weightCard(best, max, data) ? c : best);
				await Promise.all(cards.map(c => board.toGrave(c, hand)));
				await board.toHand(choice, deck);
				return;
			} else
				Carousel.curr.exit();
			await ui.queueCarousel(hand, 2, (c,i) => board.toGrave(c.cards[i], c), () => true);
			await ui.queueCarousel(deck, 1, (c,i) => board.toHand(c.cards[i], deck), () => true, true);
		},
		weight: (card, ai) => {
			let cards = ai.discardOrder(card).splice(0,2).filter(c => c.basePower < 7);
			if (cards.length < 2 || card.holder.deck.cards.length === 0)
				return 0;
			return cards[0].abilities.includes("muster") ? 50 : 25;
		}
	},
	eredin_king: {
		description: "Pegue uma carta de clima do seu baralho e jogue-a imediatamente.",
		activated: async card => {
			let deck = board.getRow(card, "deck", card.holder);
			if (card.holder.controller instanceof ControllerAI) {
				const choice = ability_dict["eredin_king"].helper(card).card;
				if (choice)
					await choice.autoplay(card.holder.deck);
			} else {
				Carousel.curr.cancel();
				await ui.queueCarousel(deck, 1, (c,i) => board.toWeather(c.cards[i], deck), c => c.faction === "weather", true);
			}
		},
		weight: (card, ai, max) => ability_dict["eredin_king"].helper(card).weight,
		helper: card => {
			const seen = new Set();
			const weather = card.holder.deck.cards.filter(c => {
				if (c.row !== "weather" || seen.has(c.name)) return false;
				seen.add(c.name);
				return true;
			});
			let out, weight = 0;
			weather.forEach( c => {
				let w = Math.max(0, card.holder.controller.weightWeather(c));
				if (w > weight) {
					weight = w;
					out = c;
				}
			});
			return {card: out, weight: weight};
		}			
	},
	eredin_treacherous: {
		description: "Passivo - dobra a força de todas as cartas de espião (afeta ambos os jogadores).",
		gameStart: () => game.doubleSpyPower = true
	},
	francesca_queen: {
		description: "Destrói a(s) unidade(s) de Combate Corporal mais fortes do inimigo, se a força combinada de todas as suas unidades de Combate Corporal for 10 ou mais.",
		activated: async card => await ability_dict["scorch_c"].placed(card),
		weight: (card, ai, max) => ai.weightScorchRow(card, max, "close")
	},
	francesca_beautiful: {
		description: "Duplica a força de todas as suas unidades de Combate à Distância (a menos que a Corneta do Comandante esteja presente na linha).",
		activated: async card => await board.getRow(card, "ranged", card.holder).leaderHorn(),
		weight: (card, ai) => ai.weightHornRow(card, board.getRow(card, "ranged", card.holder))
	},
	francesca_daisy: {
		description: "Compre uma carta extra no começo da batalha.",
		placed: card => game.gameStart.push( async () => {
			await card.holder.deck.drawMany(card.holder.hand, 1, {instant: card.holder === player_op, silent: game.roundCount === 0});
			return true;
		})
	},
	francesca_pureblood: {
		description: "Pegue uma carta de Frio Congelante do seu baralho e jogue-a imediatamente.",
		activated: async card => {
			let out = card.holder.deck.findCard(c => c.name === "Biting Frost");
			if (out)
				await out.autoplay(card.holder.deck);
		},
		weight: (card, ai) => ai.weightWeatherFromDeck(card, "frost")
	},
	francesca_hope: {
		description: "Mover unidades Ágeis para quaisquer fileiras válidas maximiza suas forças (não move unidades que já estão em suas fileiras ideais).",
		activated: async card => {
			let close = board.getRow(card, "close");
			let ranged =  board.getRow(card, "ranged");
			let cards = ability_dict["francesca_hope"].helper(card);
			await Promise.all(cards.map(async p => await board.moveTo(p.card, p.row === close ? ranged : close, p.row) ) );
			
		},
		weight: card => {
			let cards = ability_dict["francesca_hope"].helper(card);
			return cards.reduce((a,c) => a + c.weight, 0);
		},
		helper: card => {
			let close = board.getRow(card, "close");
			let ranged =  board.getRow(card, "ranged");
			return validCards(close).concat( validCards(ranged) );
			function validCards(cont) {
				return cont.findCards(c => c.row === "agile").filter(c => dif(c,cont) > 0).map(c => ({card:c, row:cont, weight:dif(c,cont)}))
			}
			function dif(card, source) {
				return (source === close ? ranged : close).calcCardScore(card) - card.power;
			}
		}
	},
	crach_an_craite: {
		description: "Embaralha todas as cartas da pilha de descarte de cada jogador e as coloca de volta no baralho.",
		activated: async card => {
			await Promise.all([card.holder, card.holder.opponent()].flatMap(player =>
				player.grave.cards.slice().map(c => board.toDeck(c, player.grave))));
			await sleep(board.decoyCooldown);
		},
		weight: (card, ai, max, data) => {
			if( game.roundCount < 2)
				return 0;
			let medics = card.holder.hand.findCard(c => c.abilities.includes("medic"));
			if (medics !== undefined)
				return 0;
			let spies = card.holder.hand.findCard(c => c.abilities.includes("spy"));
			if (spies !== undefined)
				return 0;
			if (card.holder.hand.findCard(c => c.abilities.includes("decoy")) !== undefined && (data.medic.length || data.spy.length && card.holder.deck.findCard(c => c.abilities.includes("medic")) !== undefined) )
				return 0;
			return 15;
		}
	},
	king_bran: {
		description: "As unidades perdem metade da força em condições climáticas desfavoráveis.",
		placed: card => board.row.filter((c,i) => card.holder === player_me ^ i<3).forEach(r => r.halfWeather = true)
	}
};
