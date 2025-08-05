const teamData = { //сохраняем данные команды в TeamData
	teamName: "Dream FC",
	year: 2024,
	headCoach: "JOHN Smith",
	players: [
	{id: 1, name: "Alice", position: "forward", age: 24},
	{id: 2, name: "Bob", position: "midfielder", age: 27 },
    { id: 3, name: "Charlie", position: "defender", age: 22 },
    { id: 4, name: "Diana", position: "goalkeeper", age: 29 },
    { id: 5, name: "Eve", position: "forward", age: 21 },
    { id: 6, name: "Frank", position: "midfielder", age: 26 },
	],
};
// выводим данные на экран
document.getElementById("team").textContent = teamData.teamName;
document.getElementById("year").textContent = teamData.year;
document.getElementById("head-coach").textContent = teamData.headCoach;

// 3. Функция для создания карточек игроков
function renderPlayerCards(players) {
	const container = document.getElementById("player-cards");
	container.innerHTML ="";  // Очищаем контейнер перед добавлением новых карточек



players.forEach(({ id, name, position, age}) => {
	
	const card = document.createElement("div"); // Создаем div для карточки игрока
	card.classList.add("player-card");// Добавляем CSS-класс для стилизации карточки

	 // Заполняем карточку HTML-содержимым: имя, позиция (с заглавной буквы) и возраст
	 card.innerHTML = `
	 <h3>${name}</h3>
	 <p><strong>Position:</strong> ${position.charAt(0).toUpperCase() + position.slice(1)}</p>
	<p><strong>Age:</strong> ${age}</p> `
	//"добавь элемент card в конец элемента container как потомка"
	container.appendChild(card);

});
}

//Изначально показываем всех игроков
renderPlayerCards(teamData.players);

// Обработчик для фильтрации по позиции
const select = document.getElementById("players");
select.addEventListener("change", (event) => {
	const selectedPosition = event.target.value;

	if (selectedPosition === "all") {
		renderPlayerCards(teamData.players);
	} else {
		const filteredPlayers = teamData.players.filter(
			(player) => player.position === selectedPosition
		);
		renderPlayerCards(filteredPlayers);
	}
});



