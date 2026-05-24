const questionText = document.getElementById('question-text');
const buttonsContainer = document.getElementById('buttons-container');
const cokeBottle = document.getElementById('coke-bottle');

// Повний сценарій
const steps = {
    1: { text: "Чи ти готова відповісти на декілька запитань?", answers: [{ text: "такккк", target: 4 }, { text: "ні", target: 2 }] },
    2: { text: "Нибриши", answers: [{ text: "так", target: 3 }] },
    3: { text: "Так, нибришу чи так, відповім?", answers: [{ text: "так, нибришу", target: 2 }, { text: "так, відповім", target: 4 }] },
    4: { text: "Ну, давай", answers: [{ text: "давай", target: 5 }, { text: "гоу", target: 5 }] },
    5: { text: "Ти нічого не забула?", answers: [{ text: "шо", target: 6 }, { text: "👀", target: 6 }] },
    6: { text: "Кіка кіла для кого стоїть....", special: "cola_step", answers: [{ text: "а" }, { text: "попа" }] },
    7: { text: "Знаю ж, що любиш))", answers: [{ text: "мяу", target: 8 }, { text: "нибриши", target: 8 }] },
    8: { text: "А мене?????", answers: [{ text: "йес", target: 9 }, { text: "так", target: 9 }] },
    9: { text: "А готова робити мені масаж все життя?", answers: [{ text: "так", target: 10 }, { text: "ні", isRunaway: true }] },
    10: { text: "Ну всьо тада", answers: [{ text: "👁️", target: 11 }, { text: "🤭", target: 11 }] },
    11: { text: "А, може, ну.... будеш моєю жінкою??.. 💍", answers: [{ text: "такк!!", target: 12 }] },
    12: { text: "А тепер цілуй😋", answers: [] } // Фінал без кнопок
};

function renderStep(stepNumber) {
    const currentStep = steps[stepNumber];
    if (!currentStep) return;

    // Оновлюємо текст
    questionText.innerText = currentStep.text;
    buttonsContainer.innerHTML = "";

    // --- ЛОГІКА ДЛЯ 6 КРОКУ (КІКА КІЛА) ---
    if (stepNumber === 6) {
        cokeBottle.style.pointerEvents = 'auto'; // Робимо колу клікабельною
        cokeBottle.style.cursor = 'pointer';
        
        cokeBottle.onclick = function() {
            cokeBottle.classList.add('dissolve-stars'); // Додаємо ефект розчинення
            setTimeout(() => {
                cokeBottle.style.display = 'none'; // Ховаємо зовсім
                renderStep(7); // Перехід на наступний крок
            }, 600);
        };
    } else if (stepNumber < 6) {
        // Гарантуємо, що до 6 кроку кола недоторкана
        cokeBottle.style.pointerEvents = 'none';
        cokeBottle.style.cursor = 'default';
        cokeBottle.onclick = null;
    }

    // Рендеримо кнопки
    currentStep.answers.forEach(answer => {
        const button = document.createElement('button');
        button.className = 'btn';
        button.innerText = answer.text;

        // --- ЛОГІКА ДЛЯ КНОПОК НА 6 КРОЦІ ---
        if (currentStep.special === "cola_step") {
            button.addEventListener('click', function() {
                this.classList.add('dissolve-stars');
            });
        } 
        // --- ЛОГІКА ДЛЯ КНОПКИ ЩО ТІКАЄ (9 КРОК) ---
        else if (answer.isRunaway) {
            const runawayLogic = (e) => {
                e.preventDefault(); // Захист для сенсорних екранів
                
                if (!button.classList.contains('runaway')) {
                    // Заморожуємо весь card-container
                    const container = document.querySelector('.card-container');
                    const containerRect = container.getBoundingClientRect();
                    container.style.position = 'fixed';
                    container.style.left = containerRect.left + 'px';
                    container.style.top = containerRect.top + 'px';
                    container.style.width = containerRect.width + 'px';

                    // Фіксуємо "так" на своєму місці, щоб не зрушив коли "ні" вийде з flow
                    const yesButton = buttonsContainer.querySelector('.btn:not(.runaway)');
                    if (yesButton) {
                        const yesRect = yesButton.getBoundingClientRect();
                        yesButton.style.position = 'fixed';
                        yesButton.style.left = yesRect.left + 'px';
                        yesButton.style.top = yesRect.top + 'px';
                        yesButton.style.width = yesRect.width + 'px';
                        yesButton.style.margin = '0';
                    }

                    button.classList.add('runaway');
                }

                // Обчислюємо безпечну зону екрану
                const maxX = window.innerWidth - button.offsetWidth - 20;
                const maxY = window.innerHeight - button.offsetHeight - 20;
                const centerX = window.innerWidth / 2;
                const centerY = window.innerHeight / 2;
                
                let randomX, randomY;
                let overlapping = true;
                let attempts = 0;
                
                // Перевіряємо, щоб кнопка не накладалася на кнопку "Так" (яка по центру)
                while(overlapping && attempts < 50) {
                    randomX = Math.max(20, Math.floor(Math.random() * maxX));
                    randomY = Math.max(20, Math.floor(Math.random() * maxY));
                    const dist = Math.hypot(randomX - centerX, randomY - centerY);
                    
                    if (dist > 150) { // Тримаємо дистанцію від центру мінімум 150px
                        overlapping = false;
                    }
                    attempts++;
                }
                
                button.style.left = randomX + 'px';
                button.style.top = randomY + 'px';
            };

            // Тригери для втечі
            button.addEventListener('mouseenter', runawayLogic);
            button.addEventListener('touchstart', runawayLogic, {passive: false});
        } 
        // --- СТАНДАРТНИЙ ПЕРЕХІД ---
        else {
            button.addEventListener('click', () => {
                renderStep(answer.target);
            });
        }

        buttonsContainer.appendChild(button);
    });
}

// Запускаємо валентинку
renderStep(1);