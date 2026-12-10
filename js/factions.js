"use strict"

var factions = {
	realms: {
		name: "Reinos do Norte",
		factionAbility: player => game.roundStart.push( async () => {
			if (game.roundCount > 1 && game.roundHistory[game.roundCount-2].winner === player) {
				await player.deck.draw(player.hand);
				await ui.notification("north");
			}
			return false;
		}),
		description: "Compre uma carta do seu baralho sempre que vencer uma rodada."
	},
	nilfgaard: {
		name: "Império Nilfgaardiano",
		description: "Vença sempre que houver um empate."
	},
	monsters: {
		name: "Monstros",
		factionAbility: player => game.roundEnd.push( () => {
			if (game.finished) return false;
			let units = board.row.filter( (r,i) => player === player_me ^ i < 3)
				.reduce((a,r) => r.cards.filter(c => c.isUnit()).concat(a), []);
			if (units.length === 0)
				return;
			let card = units[randomInt(units.length)];
			card.noRemove = true;
			game.roundStart.push( async () => {
				await ui.notification("monsters");
				delete card.noRemove;
				return true; 
			});
			return false;
		}),
		description: "Uma Carta de Unidade de Monstro escolhida aleatoriamente fica no campo de batalha depois de cada rodada."
	},
	scoiatael: {
		name: "Scoia'tael",
		factionAbility: player => game.gameStart.push( async () => {
			if (player.hand instanceof HandAI)
				game.firstPlayer = Math.random() < 0.5 ? player : player.opponent();
			await ui.notification("scoiatael-" + player.tag);
			if (player === player_me) {
				await ui.popup("Jogar primeiro", () => game.firstPlayer = player, "Deixe o oponente começar", () => game.firstPlayer = player.opponent(), "Você gostaria de jogar primeiro?", "A habilidade da facção Scoia'tael te permite decidir quem começará jogando.");
			}
			return true;
		}),
		description: "Você decide quem começa no início de uma batalha."
	},
	skellige: {
		name: "Skellige",
		factionAbility: player => game.roundStart.push( async () => {
			if (game.roundCount != 3)
				return false;
			await ui.notification("skellige-" + player.tag);
			// Reserve both selections before a revived medic can inspect the discard pile.
			const recovered = player.grave.findCardsRandom(c => c.isUnit() && !c.recoveryReserved, 2);
			recovered.forEach(card => { card.recoveryReserved = true; });
			try {
				for (const card of recovered) {
					delete card.recoveryReserved;
					await board.revive(card, player.grave);
				}
			} finally {
				recovered.forEach(card => { delete card.recoveryReserved; });
			}
			return true;
		}),
		description: "Duas cartas aleatórias da pilha de descarte são colocadas no campo de batalha no início da terceira rodada."
	}
}