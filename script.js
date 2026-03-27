(function() {
    // ---------- 15 пожеланий ----------
    const wishes = [
        { text: "Пусть удача всегда идет с тобой рядом 🌟", icon: "🍀" },
        { text: "Вдохновения и ярких идей! 🎨", icon: "✨" },
        { text: "Любви, которая согревает сердце 💖", icon: "💕" },
        { text: "Пусть мечты становятся реальностью 🌙", icon: "⭐" },
        { text: "Здоровья и душевного тепла 🌿", icon: "🌻" },
        { text: "Новых открытий и приключений 🗺️", icon: "🚀" },
        { text: "Пусть каждый день приносит радость ☀️", icon: "🌈" },
        { text: "Верных друзей и поддержки 🤝", icon: "💫" },
        { text: "Успеха во всех начинаниях 🏆", icon: "🎯" },
        { text: "Гармонии и спокойствия 🕊️", icon: "🌊" },
        { text: "Пусть сбудутся самые смелые желания 🎆", icon: "🌠" },
        { text: "Творческого вдохновения и легкости 🦋", icon: "🎨" },
        { text: "Пусть рядом будут только искренние люди 💎", icon: "💝" },
        { text: "Финансового благополучия 💰", icon: "💎" },
        { text: "Путешествий и новых горизонтов 🏔️", icon: "✈️" }
    ];

    const symbols = ["🔮", "⭐", "🌙", "✨", "🎴", "🔯", "🌀", "🌠", "💫", "🃏"];

    let cards = [];
    let matchTriggered = false;
    let allCardsOpened = false;

    function getRandomWishIndex() {
        return Math.floor(Math.random() * wishes.length);
    }

    function getRandomSymbol() {
        return symbols[Math.floor(Math.random() * symbols.length)];
    }

    // ---------- Эффект конфетти ----------
    let confettiActive = false;
    
    function startConfetti() {
        if (confettiActive) return;
        confettiActive = true;
        const canvas = document.getElementById('confetti-canvas');
        const ctx = canvas.getContext('2d');
        
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const particles = [];
        for (let i = 0; i < 120; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                size: Math.random() * 8 + 4,
                color: `hsl(${Math.random() * 60 + 20}, 80%, 60%)`,
                speed: Math.random() * 5 + 3,
                rotation: Math.random() * 360,
                spin: Math.random() * 10 - 5
            });
        }
        
        let animationId;
        let startTime = Date.now();
        
        function animateConfetti() {
            if (!confettiActive) return;
            
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            let allDead = true;
            for (let p of particles) {
                p.y += p.speed;
                p.rotation += p.spin;
                
                if (p.y < canvas.height + 100) {
                    allDead = false;
                    ctx.save();
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.rotation * Math.PI / 180);
                    ctx.fillStyle = p.color;
                    ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
                    ctx.restore();
                }
            }
            
            if (!allDead && Date.now() - startTime < 2000) {
                animationId = requestAnimationFrame(animateConfetti);
            } else {
                cancelAnimationFrame(animationId);
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                confettiActive = false;
            }
        }
        
        animateConfetti();
        
        setTimeout(() => {
            if (confettiActive) {
                confettiActive = false;
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        }, 2200);
    }

    // ---------- Проверка совпадений ----------
    function checkAndTriggerMatch() {
        const openedCards = cards.filter(c => c.opened);
        if (openedCards.length < 2) return false;
        
        const openedWishes = cards.map((c, idx) => ({ idx, wish: c.wishIndex, opened: c.opened })).filter(c => c.opened);
        
        for (let i = 0; i < openedWishes.length; i++) {
            for (let j = i + 1; j < openedWishes.length; j++) {
                if (openedWishes[i].wish === openedWishes[j].wish) {
                    if (!matchTriggered) {
                        matchTriggered = true;
                        startConfetti();
                        showMatchToast();
                        return true;
                    }
                }
            }
        }
        return false;
    }

    function showMatchToast() {
        const toast = document.createElement('div');
        toast.textContent = `🎉 Волшебное совпадение! 🎉`;
        toast.style.position = 'fixed';
        toast.style.bottom = '100px';
        toast.style.left = '50%';
        toast.style.transform = 'translateX(-50%)';
        toast.style.backgroundColor = '#2a1a3a';
        toast.style.color = '#ffaa77';
        toast.style.padding = '12px 24px';
        toast.style.borderRadius = '50px';
        toast.style.zIndex = '10000';
        toast.style.fontSize = '0.9rem';
        toast.style.border = '2px solid #ff8844';
        toast.style.backdropFilter = 'blur(8px)';
        toast.style.fontWeight = 'bold';
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 2000);
    }

    // ---------- Модальное окно ----------
    function showCongratsModal() {
        if (allCardsOpened) return;
        allCardsOpened = true;
        
        const modal = document.createElement('div');
        modal.className = 'congrats-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <h2>!!! ПОЗДРАВЛЯЕМ !!!</h2>
                <p>(: Вы открыли все три карты судьбы! :)</p>
                <p>Пусть все предсказания сбудутся,<br>а волшебство будет с вами каждый день!</p>
                <button class="modal-close" id="modalCloseBtn"> Закрыть </button>
            </div>
        `;
        document.body.appendChild(modal);
        
        startConfetti();
        setTimeout(() => startConfetti(), 500);
        
        const closeBtn = modal.querySelector('#modalCloseBtn');
        closeBtn.addEventListener('click', () => {
            modal.remove();
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }

    // ---------- Обновление счетчика ----------
    function updateOpenedCount() {
        const openedCount = cards.filter(c => c.opened).length;
        document.getElementById('openedCount').textContent = openedCount;
        
        if (openedCount === 3 && !allCardsOpened) {
            showCongratsModal();
        }
    }

    // ---------- Создание карточки ----------
    function createCardElement(cardData, index) {
        const card = document.createElement('div');
        card.className = 'card';
        if (cardData.opened) card.classList.add('opened');
        
        const symbolSpan = document.createElement('div');
        symbolSpan.className = `card-symbol symbol${(index % 3) + 1}`;
        symbolSpan.textContent = cardData.symbol;
        
        const labelSpan = document.createElement('div');
        labelSpan.className = 'card-label';
        labelSpan.textContent = '✦ нажми ✦';
        
        const wishDiv = document.createElement('div');
        wishDiv.className = 'card-wish';
        
        const iconSpan = document.createElement('div');
        iconSpan.className = 'wish-icon';
        iconSpan.textContent = wishes[cardData.wishIndex].icon;
        
        const textSpan = document.createElement('div');
        textSpan.className = 'wish-text';
        textSpan.textContent = wishes[cardData.wishIndex].text;
        
        wishDiv.appendChild(iconSpan);
        wishDiv.appendChild(textSpan);
        
        card.appendChild(symbolSpan);
        card.appendChild(labelSpan);
        card.appendChild(wishDiv);
        
        card.addEventListener('click', (e) => {
            e.stopPropagation();
            if (cardData.opened) return;
            
            cardData.opened = true;
            card.classList.add('opened');
            
            updateOpenedCount();
            checkAndTriggerMatch();
        });
        
        cardData.element = card;
        return card;
    }
    
    // ---------- Инициализация ----------
    function initCards() {
        cards = [];
        matchTriggered = false;
        allCardsOpened = false;
        
        for (let i = 0; i < 3; i++) {
            cards.push({
                wishIndex: getRandomWishIndex(),
                symbol: getRandomSymbol(),
                opened: false,
                element: null
            });
        }
        renderCards();
        updateOpenedCount();
    }
    
    function reshuffleCards() {
        for (let card of cards) {
            if (card.element) {
                card.element.remove();
            }
        }
        initCards();
    }
    
    function renderCards() {
        const wrapper = document.getElementById('cardsWrapper');
        wrapper.innerHTML = '';
        cards.forEach((card, idx) => {
            const cardEl = createCardElement(card, idx);
            wrapper.appendChild(cardEl);
        });
    }
    
    // ---------- Звезды ----------
    function createStars() {
        const starsContainer = document.getElementById('starsContainer');
        starsContainer.innerHTML = '';
        for (let i = 0; i < 150; i++) {
            const star = document.createElement('div');
            star.classList.add('star');
            const size = Math.random() * 2.5 + 0.8;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 100}%`;
            star.style.animationDelay = `${Math.random() * 3}s`;
            star.style.animationDuration = `${1.5 + Math.random() * 2}s`;
            starsContainer.appendChild(star);
        }
    }
    
    // ---------- События ----------
    window.addEventListener('resize', () => {
        const canvas = document.getElementById('confetti-canvas');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
    
    document.getElementById('resetBtn').addEventListener('click', () => {
        reshuffleCards();
    });
    
    // ---------- Запуск ----------
    createStars();
    initCards();
})();