document.addEventListener('DOMContentLoaded', () => {
    // Referências aos elementos HTML
    const gameSelection = document.getElementById('game-selection');
    const gameArea = document.getElementById('game-area');
    const gameTitle = gameArea.querySelector('h2');
    const gameContent = document.getElementById('game-content');
    const gameFeedback = document.getElementById('game-feedback');
    const nextQuestionBtn = document.getElementById('next-question');

    let currentGameState = {}; // Armazena o estado atual do jogo (pergunta, resposta, etc.)
    let currentQuestionIndex = 0;
    const maxQuestions = 5; // Número de perguntas por jogo
    let isAnswerChecked = false; // Flag para evitar cliques múltiplos

    // --- Funções para Navegação ---

    // Mostra a tela de seleção de jogos
    window.showMenu = () => {
        gameSelection.classList.remove('hidden');
        gameArea.classList.add('hidden');
        gameFeedback.classList.add('hidden');
        nextQuestionBtn.classList.add('hidden');
        currentQuestionIndex = 0; // Resetar o índice da questão ao voltar
        isAnswerChecked = false;
    };

    // Carrega um jogo específico
    window.loadGame = (gameType) => {
        gameSelection.classList.add('hidden');
        gameArea.classList.remove('hidden');
        gameFeedback.classList.add('hidden');
        nextQuestionBtn.classList.add('hidden');
        gameContent.innerHTML = ''; // Limpa o conteúdo anterior
        currentQuestionIndex = 0;
        isAnswerChecked = false;

        switch (gameType) {
            case 'counting':
                gameTitle.textContent = 'Contando Objetos 🍎';
                currentGameState.gameType = 'counting';
                generateCountingQuestion();
                break;
            case 'addition':
                gameTitle.textContent = 'Soma das Frutas ➕';
                currentGameState.gameType = 'addition';
                generateAdditionQuestion();
                break;
            case 'sequence':
                gameTitle.textContent = 'Qual o Número? ❓';
                currentGameState.gameType = 'sequence';
                generateSequenceQuestion();
                break;
            case 'comparison':
                gameTitle.textContent = 'Comparando Tamanhos 📏';
                currentGameState.gameType = 'comparison';
                generateComparisonQuestion();
                break;
            default:
                showMenu(); // Volta ao menu se o tipo de jogo for inválido
        }
    };

    // Gera a próxima questão ou finaliza o jogo
    window.nextQuestion = () => {
        currentQuestionIndex++;
        gameFeedback.classList.add('hidden');
        nextQuestionBtn.classList.add('hidden');
        gameContent.innerHTML = ''; // Limpa o conteúdo anterior
        isAnswerChecked = false;

        if (currentQuestionIndex >= maxQuestions) {
            displayGameEndMessage();
            return;
        }

        switch (currentGameState.gameType) {
            case 'counting':
                generateCountingQuestion();
                break;
            case 'addition':
                generateAdditionQuestion();
                break;
            case 'sequence':
                generateSequenceQuestion();
                break;
            case 'comparison':
                generateComparisonQuestion();
                break;
        }
    };

    // Exibe mensagem de fim de jogo
    function displayGameEndMessage() {
        gameContent.innerHTML = `
            <p class="question-text">🎉 Parabéns! Você completou todas as ${maxQuestions} perguntas!</p>
            <p class="question-text">Continue aprendendo e se divertindo!</p>
            <img src="https://via.placeholder.com/150/FFD700/000000?text=FIM!" alt="Fim do Jogo" style="margin-top: 20px; border-radius: 50%;">
        `;
        gameFeedback.classList.add('hidden');
        nextQuestionBtn.classList.add('hidden');
    }

    // --- Funções Auxiliares de UI ---

    // Exibe feedback (correto/errado)
    function showFeedback(isCorrect, message) {
        gameFeedback.textContent = message;
        gameFeedback.classList.remove('hidden', 'correct', 'wrong');
        if (isCorrect) {
            gameFeedback.classList.add('correct');
        } else {
            gameFeedback.classList.add('wrong');
        }
        nextQuestionBtn.classList.remove('hidden'); // Sempre mostra o botão de próxima
    }

    // Embaralha um array
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    // FUNÇÃO REESTABELECIDA: Gera opções de múltipla escolha
    function generateOptions(correctAnswer) {
        let options = new Set();
        options.add(correctAnswer);

        // Adiciona 3 opções erradas, garantindo que não sejam repetidas
        while (options.size < 4) {
            let fakeAnswer = Math.floor(Math.random() * 15) + 1; // Respostas de 1 a 15 (ajuste o range se necessário)
            if (fakeAnswer !== correctAnswer) {
                options.add(fakeAnswer);
            }
        }
        return shuffleArray(Array.from(options));
    }
    
    // FUNÇÃO REESTABELECIDA: Verifica a resposta (usada por Counting, Addition, Sequence)
    window.checkAnswer = (selectedAnswer) => {
        if (isAnswerChecked) return; // Evita cliques múltiplos

        isAnswerChecked = true;
        
        const buttons = document.querySelectorAll('.option-button');
        let buttonClicked = null;

        buttons.forEach(button => {
            const optionValue = parseInt(button.textContent);
            
            if (optionValue === selectedAnswer) {
                buttonClicked = button;
            }
            // Destaca a resposta correta e desabilita os botões
            if (optionValue === currentGameState.correctAnswer) {
                button.classList.add('correct');
            }
            button.disabled = true;
        });

        if (selectedAnswer === currentGameState.correctAnswer) {
            buttonClicked.classList.remove('correct'); 
            buttonClicked.classList.add('correct');
            showFeedback(true, "✅ Correto! Excelente trabalho!");
        } else {
            buttonClicked.classList.add('wrong');
            showFeedback(false, "❌ Errado. Tente novamente na próxima!");
        }
    };


    // --- Mini-Game 1: Contando Objetos ---
    const countingObjects = ['apple.png', 'banana.png', 'orange.png', 'star.png', 'circle.png'];

    function generateCountingQuestion() {
        const numObjects = Math.floor(Math.random() * 8) + 3; // 3 a 10 objetos
        const objectImage = `images/${countingObjects[Math.floor(Math.random() * countingObjects.length)]}`;

        currentGameState.correctAnswer = numObjects;

        let itemsHtml = '';
        for (let i = 0; i < numObjects; i++) {
            itemsHtml += `<img src="${objectImage}" alt="Objeto" />`;
        }

        const questionHtml = `
            <p class="question-text">Quantos objetos você vê?</p>
            <div class="item-group">${itemsHtml}</div>
            <div class="options-container">
                ${generateOptions(numObjects).map(option => `<button class="option-button" onclick="checkAnswer(${option})">${option}</button>`).join('')}
            </div>
        `;
        gameContent.innerHTML = questionHtml;
    }

    // --- Mini-Game 2: Soma das Frutas ---
    const fruitImages = ['apple.png', 'banana.png', 'orange.png', 'grape.png'];

    function generateAdditionQuestion() {
        const num1 = Math.floor(Math.random() * 5) + 1; // 1 a 5
        const num2 = Math.floor(Math.random() * 5) + 1; // 1 a 5
        const fruit1 = `images/${fruitImages[Math.floor(Math.random() * fruitImages.length)]}`;
        const fruit2 = `images/${fruitImages[Math.floor(Math.random() * fruitImages.length)]}`;

        currentGameState.correctAnswer = num1 + num2;

        let itemsHtml1 = '';
        for (let i = 0; i < num1; i++) itemsHtml1 += `<img src="${fruit1}" alt="Fruta" />`;
        let itemsHtml2 = '';
        for (let i = 0; i < num2; i++) itemsHtml2 += `<img src="${fruit2}" alt="Fruta" />`;

        const questionHtml = `
            <p class="question-text">Quantas frutas ao todo?</p>
            <div style="display: flex; align-items: center; justify-content: center; gap: 20px;">
                <div class="item-group">${itemsHtml1}</div>
                <span style="font-size: 3em; font-family: 'Fredoka One', cursive; color: var(--secondary-color);">+</span>
                <div class="item-group">${itemsHtml2}</div>
            </div>
            <div class="options-container">
                ${generateOptions(currentGameState.correctAnswer).map(option => `<button class="option-button" onclick="checkAnswer(${option})">${option}</button>`).join('')}
            </div>
        `;
        gameContent.innerHTML = questionHtml;
    }

    // --- Mini-Game 3: Qual o Número? ---
    function generateSequenceQuestion() {
        const start = Math.floor(Math.random() * 10) + 1; // Início da sequência
        const gap = Math.floor(Math.random() * 3) + 1; // Intervalo (1, 2 ou 3)
        const missingIndex = Math.floor(Math.random() * 4); // Índice do número que falta (0 a 3)

        const sequence = [];
        for (let i = 0; i < 5; i++) { // 5 números na sequência
            sequence.push(start + (i * gap));
        }

        currentGameState.correctAnswer = sequence[missingIndex];

        const sequenceHtml = sequence.map((num, index) =>
            `<div class="number-box ${index === missingIndex ? 'missing' : ''}">${index === missingIndex ? '?' : num}</div>`
        ).join('');

        const questionHtml = `
            <p class="question-text">Qual o número que falta?</p>
            <div class="number-sequence">${sequenceHtml}</div>
            <div class="options-container">
                ${generateOptions(currentGameState.correctAnswer).map(option => `<button class="option-button" onclick="checkAnswer(${option})">${option}</button>`).join('')}
            </div>
        `;
        gameContent.innerHTML = questionHtml;
    }

    // --- Mini-Game 4: Comparando Tamanhos (Drag and Drop) ---
    const comparisonObjects = [
        { name: "Caixa Pequena", image: "images/small_box.png", size: 1 },
        { name: "Caixa Média", image: "images/medium_box.png", size: 2 },
        { name: "Caixa Grande", image: "images/large_box.png", size: 3 }
    ];

    function generateComparisonQuestion() {
        const itemsToDrag = shuffleArray([...comparisonObjects]); // Embaralha os itens

        currentGameState.correctOrder = itemsToDrag.slice().sort((a, b) => a.size - b.size); // Ordem correta por tamanho
        currentGameState.currentOrder = []; // Ordem que o usuário arrasta

        const dragSourceHtml = itemsToDrag.map(item => `
            <div class="draggable-item" draggable="true" data-size="${item.size}" data-name="${item.name}">
                <img src="images/${item.image.split('/')[1]}" alt="${item.name}" style="width: 70px; height: 70px;">
            </div>
        `).join('');

        const dropTargetsHtml = `
            <div class="drop-zone" data-index="0">Menor</div>
            <div class="drop-zone" data-index="1">Médio</div>
            <div class="drop-zone" data-index="2">Maior</div>
        `;

        const questionHtml = `
            <p class="question-text">Arrume os objetos do menor para o maior!</p>
            <div class="drag-drop-container">
                <div class="drag-source">
                    <p style="font-size: 1.2em; color: #6a0572; font-weight: bold;">Arraste de aqui:</p>
                    ${dragSourceHtml}
                </div>
                <div class="drop-targets">
                    <p style="font-size: 1.2em; color: #6a0572; font-weight: bold;">Solte aqui:</p>
                    ${dropTargetsHtml}
                </div>
            </div>
            <button class="option-button" style="margin-top: 20px;" onclick="checkComparisonOrder()">Verificar Ordem</button>
        `;
        gameContent.innerHTML = questionHtml;
        setupDragAndDrop();
    }

    function setupDragAndDrop() {
        const draggables = document.querySelectorAll('.draggable-item');
        const dropZones = document.querySelectorAll('.drop-zone');
        let draggedItem = null;

        draggables.forEach(draggable => {
            draggable.addEventListener('dragstart', (e) => {
                draggedItem = draggable;
                e.dataTransfer.setData('text/plain', draggable.dataset.name); // Para Firefox
                draggable.classList.add('dragging');
            });
            draggable.addEventListener('dragend', () => {
                if (draggedItem) draggedItem.classList.remove('dragging');
                draggedItem = null;
            });
        });

        dropZones.forEach(zone => {
            zone.addEventListener('dragover', (e) => {
                e.preventDefault(); // Necessário para permitir o drop
                zone.classList.add('hovered');
            });
            zone.addEventListener('dragleave', () => {
                zone.classList.remove('hovered');
            });
            zone.addEventListener('drop', (e) => {
                e.preventDefault();
                zone.classList.remove('hovered');

                // Garante que só um item seja adicionado e que o item arrastado não seja nulo
                if (zone.children.length === 1 && zone.children[0].classList.contains('draggable-item')) { 
                    // Zona já preenchida, não permite soltar
                    return;
                }
                
                if (draggedItem) { 
                    // Se o item que está na zona for o texto ("Menor/Médio/Maior"), limpa.
                    if (zone.textContent.trim().length > 0 && !zone.querySelector('.draggable-item')) {
                        zone.textContent = '';
                    }
                    
                    zone.appendChild(draggedItem);
                    zone.classList.add('filled');
                    draggedItem.style.margin = '0'; // Remover margem para centralizar melhor

                    // Adiciona o item à ordem atual do jogo (se necessário para lógica de verificação)
                    currentGameState.currentOrder[parseInt(zone.dataset.index)] = {
                        name: draggedItem.dataset.name,
                        size: parseInt(draggedItem.dataset.size)
                    };
                }
            });
        });
    }

    // FUNÇÃO CORRIGIDA E REESTABELECIDA: Verifica a ordem no jogo de comparação
    window.checkComparisonOrder = () => {
        if (isAnswerChecked) return;
        
        const dropZones = document.querySelectorAll('.drop-zone');
        const filledZones = Array.from(dropZones).filter(zone => zone.querySelector('.draggable-item'));

        if (filledZones.length !== comparisonObjects.length) {
            showFeedback(false, "Arrume todos os objetos nas zonas!");
            // Não retorna 'isAnswerChecked = true' para permitir que o usuário tente novamente
            return; 
        }

        isAnswerChecked = true;
        let isOrderCorrect = true;
        
        // Verifica a ordem (o data-index da zona deve corresponder ao size correto do objeto)
        for (let i = 0; i < dropZones.length; i++) {
            const item = dropZones[i].querySelector('.draggable-item');
            // A zona de índice 0 deve ter o size 1 (Menor), índice 1 deve ter size 2 (Médio), etc.
            if (!item || parseInt(item.dataset.size) !== currentGameState.correctOrder[i].size) {
                 // Aqui usamos a ordem correta pré-calculada (currentGameState.correctOrder[i].size)
                 // A ordem correta é [size=1, size=2, size=3]
                if (parseInt(item.dataset.size) !== (i + 1)) {
                    isOrderCorrect = false;
                    break;
                }
            }
        }

        if (isOrderCorrect) {
            showFeedback(true, "🎉 Muito bem! Ordem Correta!");
            // Desabilita interação de arrastar após a verificação
            document.querySelectorAll('.draggable-item').forEach(item => item.draggable = false);
        } else {
            showFeedback(false, "❌ Ordem Incorreta. Tente novamente!");
            isAnswerChecked = false; // Permite tentar novamente sem clicar no "Próxima Pergunta"
        }
    };
}); // FECHAMENTO FINAL DO document.addEventListener