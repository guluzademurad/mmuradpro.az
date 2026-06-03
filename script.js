// Конфигурация URL адресов поисковиков
const engineUrls = {
    google: 'https://www.google.com/search?q=',
    yandex: 'https://yandex.ru/search/?text=',
    duckduckgo: 'https://duckduckgo.com/?q=',
    bing: 'https://www.bing.com/search?q=',
    yahoo: 'https://search.yahoo.com/search?p=',
    perplexity: 'https://www.perplexity.ai/search?q=',
    you: 'https://you.com/search?q='
};

const engineNames = {
    google: 'Google',
    yandex: 'Yandex',
    duckduckgo: 'DuckDuckGo',
    bing: 'Bing',
    yahoo: 'Yahoo',
    perplexity: 'Perplexity',
    you: 'You.com'
};

let currentEngine = 'google';

// 1. Живые часы
function updateClock() {
    const clockEl = document.getElementById('clock');
    if (clockEl) {
        const now = new Date();
        clockEl.textContent = now.toTimeString().split(' ')[0];
    }
}
setInterval(updateClock, 1000);
updateClock();

// 2. Логика переключения Поисковых систем + Анимация ползунка
function setEngine(engine, element) {
    currentEngine = engine;
    
    // Обновляем текстовую метку
    document.getElementById('currentEngineLabel').textContent = engineNames[engine];
    
    // Перемещаем индикатор внутри контейнера кнопок
    const indicator = document.getElementById('engineIndicator');
    if (element && indicator) {
        indicator.style.width = `${element.offsetWidth}px`;
        indicator.style.height = `${element.offsetHeight}px`;
        indicator.style.left = `${element.offsetLeft}px`;
        indicator.style.top = `${element.offsetTop}px`;
    }
}

// Инициализация позиции ползунка при загрузке страницы
window.addEventListener('load', () => {
    const defaultActive = document.querySelector('.engine-card.active') || document.querySelector('.engine-card');
    if (defaultActive) {
        setEngine('google', defaultActive);
    }
});

// 3. Функция Поиска
function search() {
    const query = document.getElementById('searchInput').value.trim();
    if (query) {
        const targetUrl = engineUrls[currentEngine] + encodeURIComponent(query);
        window.open(targetUrl, '_blank'); // Открывать в новой вкладке
    }
}

// Поиск по нажатию на клавишу Enter
document.getElementById('searchInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        search();
    }
});

// 4. Голосовой поиск (Web Speech API)
function startVoiceSearch() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        alert("К сожалению, ваш браузер не поддерживает голосовой ввод.");
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'ru-RU';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    const indicator = document.getElementById('searchIndicator');
    
    recognition.onstart = () => {
        if (indicator) indicator.classList.add('listening');
    };

    recognition.onspeechend = () => {
        if (indicator) indicator.classList.remove('listening');
        recognition.stop();
    };

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        document.getElementById('searchInput').value = transcript;
        search(); // Автоматически запускаем поиск после распознавания
    };

    recognition.onerror = () => {
        if (indicator) indicator.classList.remove('listening');
    };

    recognition.start();
}

// 5. Переключение Темы (Светлая / Темная)
function toggleTheme(btn) {
    document.body.classList.toggle('light-theme');
    
    // Сдвиг гипотетического внутреннего ползунка для элементов управления (при желании)
    const controlsIndicator = document.getElementById('controlsIndicator');
    if (btn && controlsIndicator) {
        controlsIndicator.style.width = `${btn.offsetWidth}px`;
        controlsIndicator.style.left = `${btn.offsetLeft}px`;
    }
}

// 6. Загрузка пользовательских обоев через Input
document.getElementById('bgUpload').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            const bg = document.querySelector('.background');
            bg.style.backgroundImage = `url('${event.target.result}')`;
            localStorage.setItem('customWallpaper', event.target.result); // Сохраняем в память браузера
        };
        reader.readAsDataURL(file);
    }
});

// 7. Показ / Скрытие панели системных обоев
function openSystemWallpapers() {
    const panel = document.getElementById('systemWallpapers');
    if (panel) {
        panel.classList.toggle('open');
    }
}

// Установка системных градиентов
const presets = [
    'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
    'linear-gradient(135deg, #ed4264, #ffedbc)',
    'linear-gradient(135deg, #2193b0, #6dd5ed)',
    'linear-gradient(135deg, #ca7346, #643177)'
];

function setSystemWallpaper(index) {
    const bg = document.querySelector('.background');
    bg.style.backgroundImage = 'none';
    bg.style.background = presets[index];
    localStorage.setItem('customWallpaper', presets[index]);
}

// 8. Сброс стиля по умолчанию
function resetBackground() {
    const bg = document.querySelector('.background');
    localStorage.removeItem('customWallpaper');
    bg.style.backgroundImage = 'none';
    if (document.body.classList.contains('light-theme')) {
        bg.style.background = 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)';
    } else {
        bg.style.background = 'linear-gradient(135deg, #1f1c2c 0%, #928dab 100%)';
    }
}

// Проверка сохраненных обоев при старте
const savedBg = localStorage.getItem('customWallpaper');
if (savedBg) {
    const bg = document.querySelector('.background');
    if(savedBg.startsWith('linear-gradient')) {
        bg.style.background = savedBg;
    } else {
        bg.style.backgroundImage = `url('${savedBg}')`;
    }
}