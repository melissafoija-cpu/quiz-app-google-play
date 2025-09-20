// Controle das telas
let currentScreen = 'welcome'; // 'welcome', 'loading', 'quiz'

// Função para mostrar a tela de carregamento
function showLoadingScreen() {
    currentScreen = 'loading';
    const welcomePage = document.getElementById('welcome-page');
    const loadingPage = document.getElementById('loading-page');
    
    if (welcomePage) welcomePage.style.display = 'none';
    if (loadingPage) loadingPage.style.display = 'flex';
    
    // Simular progresso de carregamento
    let progress = 0;
    const progressFill = document.getElementById('progress-fill');
    
    const progressInterval = setInterval(() => {
        progress += Math.random() * 10 + 3; // Incremento aleatório entre 3-13%
        if (progress > 100) progress = 100;
        
        if (progressFill) progressFill.style.width = progress + '%';
        
        if (progress >= 100) {
            clearInterval(progressInterval);
            setTimeout(() => {
                showSuccessMessage();
            }, 1000); // Aumentado para 1 segundo de pausa
        }
    }, 300); // Aumentado para 300ms para tornar mais lento
}

// Função para mostrar a mensagem de sucesso
function showSuccessMessage() {
    const loadingMessage = document.getElementById('loading-message');
    const progressBar = document.querySelector('.progress-bar');
    const successMessage = document.getElementById('success-message');
    
    if (loadingMessage) loadingMessage.style.display = 'none';
    if (progressBar) progressBar.style.display = 'none';
    if (successMessage) successMessage.style.display = 'block';
}

// Função para iniciar o quiz
function startQuiz() {
    currentScreen = 'quiz';
    const loadingPage = document.getElementById('loading-page');
    const playStoreHeader = document.getElementById('play-store-header');
    const mainContent = document.getElementById('main-content');
    
    if (loadingPage) loadingPage.style.display = 'none';
    if (playStoreHeader) playStoreHeader.style.display = 'block';
    if (mainContent) mainContent.style.display = 'flex';
    
    // Inicializar o quiz
    initializeQuiz();
}

// Dados das categorias
const categories = [
    {
        name: "Melhor Jogo de 2025",
        apps: [
            { name: "Genshin Impact", image: "assets/images/games/genshin_impact.png" },
            { name: "Call of Duty: Mobile", image: "assets/images/games/call_of_duty_mobile.jpg" },
            { name: "Subway Surfers", image: "assets/images/games/subway_surfers.jpg" },
            { name: "Roblox", image: "assets/images/games/roblox.jpg" },
            { name: "Free Fire", image: "assets/images/games/free_fire.png" }
        ],
        reward: 72.57
    },
    {
        name: "Melhor Aplicativo de Produtividade de 2025",
        apps: [
            { name: "Notion", image: "assets/images/productivity/notion.png" },
            { name: "Todoist", image: "assets/images/productivity/todoist.png" },
            { name: "Trello", image: "assets/images/productivity/trello.png" },
            { name: "Google Keep", image: "assets/images/productivity/google_keep.png" },
            { name: "Microsoft To Do", image: "assets/images/productivity/microsoft_to_do.png" }
        ],
        reward: 72.57
    },
    {
        name: "Melhor Aplicativo de Entretenimento de 2025",
        apps: [
            { name: "TikTok", image: "assets/images/entertainment/tiktok.jpg" },
            { name: "YouTube", image: "assets/images/entertainment/youtube.png" },
            { name: "Netflix", image: "assets/images/entertainment/netflix.png" },
            { name: "Spotify", image: "assets/images/entertainment/spotify.png" },
            { name: "Disney+", image: "assets/images/entertainment/disney_plus.png" }
        ],
        reward: 72.57
    },
    {
        name: "Melhor Aplicativo de Saúde e Fitness de 2025",
        apps: [
            { name: "Google Fit", image: "assets/images/health_fitness/google_fit.png" },
            { name: "Fitbit", image: "assets/images/health_fitness/fitbit.jpg" },
            { name: "Nike Training Club", image: "assets/images/health_fitness/nike_training_club.jpg" },
            { name: "Strava", image: "assets/images/health_fitness/strava.png" },
            { name: "Samsung Health", image: "assets/images/health_fitness/samsung_health.jpg" }
        ],
        reward: 72.57
    },
    {
        name: "Melhor Aplicativo de Finanças de 2025",
        apps: [
            { name: "Mobills", image: "assets/images/finance/mobills.jpg" },
            { name: "Money Manager", image: "assets/images/finance/money_manager.jpg" },
            { name: "Monefy", image: "assets/images/finance/monefy.jpg" },
            { name: "Organizze", image: "assets/images/finance/organizze.jpg" },
            { name: "Minhas Economias", image: "assets/images/finance/minhas_economias.jpg" }
        ],
        reward: 72.57
    },
    {
        name: "Melhor Aplicativo de Redes Sociais de 2025",
        apps: [
            { name: "WhatsApp", image: "assets/images/social_media/whatsapp.jpg" },
            { name: "Instagram", image: "assets/images/social_media/instagram.jpg" },
            { name: "Facebook", image: "assets/images/social_media/facebook.png" },
            { name: "TikTok", image: "assets/images/entertainment/tiktok.jpg" },
            { name: "X (Twitter)", image: "assets/images/social_media/x_twitter.png" }
        ],
        reward: 72.58
    }
];

// Estado da aplicação
let currentCategoryIndex = 0;
let currentBalance = 0;
let selectedApp = null;

// Elementos DOM
const categoryTitle = document.getElementById("category-title");
const appsGrid = document.getElementById("apps-grid");
const currentBalanceSpan = document.getElementById("current-balance");
const voteButton = document.getElementById("vote-button");
const rewardPopup = document.getElementById("reward-popup");
const rewardAmountSpan = document.getElementById("reward-amount");
const nextCategoryButton = document.getElementById("next-category-button");
const cashoutPage = document.getElementById("cashout-page");
const finalBalanceSpan = document.getElementById("final-balance");
const mainContent = document.getElementById("main-content");

// Função para criar efeito de confete
function createConfetti() {
    const colors = ['#34a853', '#1976d2', '#ff6f00', '#d32f2f', '#9c27b0'];
    
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        document.body.appendChild(confetti);
        
        // Remove confete após a animação
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 4000);
    }
}

// Função para vibrar o dispositivo (se suportado)
function vibrate(pattern = [100, 50, 100]) {
    if (navigator.vibrate) {
        navigator.vibrate(pattern);
    }
}

// Função para animar o saldo
function animateBalance(newBalance) {
    const balanceElement = document.getElementById("current-balance");
    const startBalance = currentBalance;
    const endBalance = newBalance;
    const duration = 1200;
    const startTime = performance.now();
    
    function updateBalance(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (ease-out-back)
        const easeOutBack = 1 + 2.7 * Math.pow(progress - 1, 3) + 1.7 * Math.pow(progress - 1, 2);
        
        const currentValue = startBalance + (endBalance - startBalance) * easeOutBack;
        balanceElement.textContent = `R$ ${currentValue.toFixed(2).replace(".", ",")}`;
        
        if (progress < 1) {
            requestAnimationFrame(updateBalance);
        }
    }
    
    requestAnimationFrame(updateBalance);
}

// Função para tocar som de seleção
function playSelectSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(1000, audioContext.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    } catch (e) {
        // Fallback silencioso
    }
}

// Função para tocar som de sucesso
function playSuccessSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Primeira nota
        const osc1 = audioContext.createOscillator();
        const gain1 = audioContext.createGain();
        osc1.connect(gain1);
        gain1.connect(audioContext.destination);
        osc1.frequency.setValueAtTime(523, audioContext.currentTime); // C5
        gain1.gain.setValueAtTime(0.1, audioContext.currentTime);
        gain1.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.2);
        osc1.start(audioContext.currentTime);
        osc1.stop(audioContext.currentTime + 0.2);
        
        // Segunda nota
        const osc2 = audioContext.createOscillator();
        const gain2 = audioContext.createGain();
        osc2.connect(gain2);
        gain2.connect(audioContext.destination);
        osc2.frequency.setValueAtTime(659, audioContext.currentTime + 0.1); // E5
        gain2.gain.setValueAtTime(0.1, audioContext.currentTime + 0.1);
        gain2.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.3);
        osc2.start(audioContext.currentTime + 0.1);
        osc2.stop(audioContext.currentTime + 0.3);
        
        // Terceira nota
        const osc3 = audioContext.createOscillator();
        const gain3 = audioContext.createGain();
        osc3.connect(gain3);
        gain3.connect(audioContext.destination);
        osc3.frequency.setValueAtTime(784, audioContext.currentTime + 0.2); // G5
        gain3.gain.setValueAtTime(0.1, audioContext.currentTime + 0.2);
        gain3.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.5);
        osc3.start(audioContext.currentTime + 0.2);
        osc3.stop(audioContext.currentTime + 0.5);
    } catch (e) {
        // Fallback silencioso
    }
}

// Função para carregar categoria
function loadCategory() {
    if (currentCategoryIndex < categories.length) {
        const category = categories[currentCategoryIndex];
        
        // Atualiza título da categoria
        categoryTitle.textContent = `Categoria: ${category.name}`;
        
        // Limpa grid anterior
        appsGrid.innerHTML = "";
        selectedApp = null;
        voteButton.disabled = true;

        // Adiciona animação de fade-in ao conteúdo
        mainContent.classList.add('fade-in');
        
        // Carrega apps da categoria
        category.apps.forEach((app, index) => {
            const appItem = document.createElement("div");
            appItem.classList.add("app-item");
            appItem.setAttribute("role", "radio");
            appItem.setAttribute("aria-checked", "false");
            appItem.setAttribute("tabindex", "0");
            
            appItem.innerHTML = `
                <img 
                    src="${app.image}" 
                    alt="${app.name}" 
                    class="app-icon"
                    onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTYiIGZpbGw9IiMxOTc2ZDIiLz4KPHN2ZyB4PSIxNiIgeT0iMTYiIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+CjxwYXRoIGQ9Ik0xMiAyQzYuNDggMiAyIDYuNDggMiAxMnM0LjQ4IDEwIDEwIDEwIDEwLTQuNDggMTAtMTBTMTcuNTIgMiAxMiAyem0tMiAxNWwtNS01IDEuNDEtMS40MUwxMCAxNC4xN2w3LjU5LTcuNTlMMTkgOGwtOSA5eiIvPgo8L3N2Zz4KPC9zdmc+'"
                >
                <p class="app-name">${app.name}</p>
            `;
            
            // Adiciona animação de entrada escalonada
            appItem.style.opacity = '0';
            appItem.style.transform = 'translateY(20px)';
            setTimeout(() => {
                appItem.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
                appItem.style.opacity = '1';
                appItem.style.transform = 'translateY(0)';
            }, index * 100);
            
            // Event listeners
            const selectApp = () => {
                // Remove seleção anterior
                document.querySelectorAll(".app-item").forEach(item => {
                    item.classList.remove("selected");
                    item.setAttribute("aria-checked", "false");
                });
                
                // Seleciona app atual
                appItem.classList.add("selected");
                appItem.setAttribute("aria-checked", "true");
                selectedApp = app;
                voteButton.disabled = false;
                
                // Efeitos
                vibrate([50]);
                playSelectSound();
            };
            
            appItem.addEventListener("click", selectApp);
            appItem.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    selectApp();
                }
            });
            
            appsGrid.appendChild(appItem);
        });
        
        // Remove classe de animação após completar
        setTimeout(() => {
            mainContent.classList.remove('fade-in');
        }, 600);
        
    } else {
        showCashoutPage();
    }
}

// Função para mostrar popup de recompensa
function showPopup(reward) {
    rewardAmountSpan.textContent = reward.toFixed(2).replace(".", ",");
    rewardPopup.classList.add("active");
    rewardPopup.setAttribute("aria-hidden", "false");
    
    // Efeitos visuais e sonoros
    createConfetti();
    vibrate([100, 50, 100, 50, 200]);
    playSuccessSound();
    
    // Foco no botão do popup para acessibilidade
    setTimeout(() => {
        nextCategoryButton.focus();
    }, 500);
}

// Função para esconder popup
function hidePopup() {
    rewardPopup.classList.remove("active");
    rewardPopup.setAttribute("aria-hidden", "true");
}

// Função para mostrar página de saque
function showCashoutPage() {
    mainContent.style.display = "none";
    cashoutPage.style.display = "flex";
    cashoutPage.setAttribute("aria-hidden", "false");
    finalBalanceSpan.textContent = currentBalance.toFixed(2).replace(".", ",");
    
    // Efeito final de confete
    createConfetti();
    setTimeout(() => createConfetti(), 1000);
    setTimeout(() => createConfetti(), 2000);
    
    // Vibração de celebração
    vibrate([200, 100, 200, 100, 300]);
}

// Event listeners
voteButton.addEventListener("click", () => {
    if (selectedApp) {
        const category = categories[currentCategoryIndex];
        const newBalance = currentBalance + category.reward;
        
        // Anima o saldo
        animateBalance(newBalance);
        currentBalance = newBalance;
        
        showPopup(category.reward);
    }
});

nextCategoryButton.addEventListener("click", () => {
    hidePopup();
    currentCategoryIndex++;
    loadCategory();
});

// Adiciona efeitos de hover nos botões
document.addEventListener('DOMContentLoaded', () => {
    // Efeitos sonoros em botões
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            if (!button.disabled) {
                playSelectSound();
            }
        });
    });
    
    // Suporte a teclado para navegação
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && rewardPopup.classList.contains('active')) {
            nextCategoryButton.click();
        }
    });
    
    // Inicializa a aplicação
    loadCategory();
});

// Prevenção de zoom em dispositivos móveis
document.addEventListener('gesturestart', function (e) {
    e.preventDefault();
});

// Otimização para dispositivos móveis
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
}

// Service Worker para cache (opcional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    // Event listeners para os botões das novas telas
    const verifyBtn = document.getElementById('verify-button');
    const advanceBtn = document.getElementById('advance-button');
    
    if (verifyBtn) verifyBtn.addEventListener('click', showLoadingScreen);
    if (advanceBtn) advanceBtn.addEventListener('click', startQuiz);
    
    // Inicializar o quiz se estivermos na tela do quiz
    if (currentScreen === 'quiz') {
        initializeQuiz();
    }
});

