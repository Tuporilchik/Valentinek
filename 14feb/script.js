// Инициализация particles.js
particlesJS('particles-js', {
    particles: {
        number: { value: 30 },
        color: { value: '#ff4d6d' },
        shape: { type: 'circle' },
        opacity: {
            value: 0.3,
            random: true
        },
        size: {
            value: 3,
            random: true
        },
        line_linked: {
            enable: true,
            distance: 150,
            color: '#ff4d6d',
            opacity: 0.2,
            width: 1
        },
        move: {
            enable: true,
            speed: 1,
            direction: 'none',
            random: true
        }
    },
    interactivity: {
        detect_on: 'canvas',
        events: {
            onhover: { enable: true, mode: 'grab' },
            onclick: { enable: true, mode: 'push' }
        }
    }
});

// Прелоудер
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    const content = document.querySelector('.content');
    
    setTimeout(() => {
        preloader.classList.add('hidden');
        content.classList.remove('hidden');
        startCounters();
    }, 1500);
});

// Счетчики
function startCounters() {
    const heartCounter = document.getElementById('heartCounter');
    let hearts = 0;
    const targetHearts = 496;
    
    const heartInterval = setInterval(() => {
        hearts += 5;
        if (hearts >= targetHearts) {
            hearts = targetHearts;
            clearInterval(heartInterval);
        }
        heartCounter.textContent = hearts + '+';
    }, 20);
}

// Навигация по секциям
const sections = document.querySelectorAll('.section');
const navDots = document.querySelectorAll('.nav-dot');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 300) {
            current = section.getAttribute('id');
        }
    });
    
    navDots.forEach(dot => {
        dot.classList.remove('active');
        if (dot.dataset.section === current) {
            dot.classList.add('active');
        }
    });
});

navDots.forEach(dot => {
    dot.addEventListener('click', () => {
        const section = document.getElementById(dot.dataset.section);
        section.scrollIntoView({ behavior: 'smooth' });
    });
});

// ========== ГАЛЕРЕЯ С ФОТО И ВИДЕО ==========
const momentPhotos = document.getElementById('momentPhotos');
const photoModal = document.getElementById('photoModal');
const videoModal = document.getElementById('videoModal');
const expandedPhoto = document.getElementById('expandedPhoto');
const expandedVideo = document.getElementById('expandedVideo');
const photoCounter = document.getElementById('photoCounter');
const videoCounter = document.getElementById('videoCounter');
const prevBtn = document.getElementById('prevPhoto');
const nextBtn = document.getElementById('nextPhoto');
const closePhotoModal = document.getElementById('closePhotoModal');
const closeVideoModal = document.getElementById('closeVideoModal');

// Данные о моментах с фото и видео
const moments = {
    minecraft: {
        title: 'Выживание в Minecraft',
        icon: '⛏️',
        items: [
            { type: 'image', file: 'mine.jpg', caption: 'Пабєда над драконіщєм', date: '30.01.2026' },
            { type: 'image', file: 'mine1.jpg', caption: 'Незер сетіки', date: '28.01.2026' },
            { type: 'video', file: 'mine2.mp4', caption: 'Рідна дає баригі ізумруди', date: '18.01.2026', duration: '0:03' }
        ]
    },
    meet: {
        title: 'Наше знакомство',
        icon: '👋',
        items: [
            { type: 'image', file: 'meet.jpg', caption: 'Первый разговор', date: '06.10.2024' },
            { type: 'image', file: 'meet1.jpg', caption: 'Любовь марковь', date: '14.10.2024' },
            { type: 'image', file: 'meet2.jpg', caption: 'Камплімєнти', date: '07.10.2024' }
        ]
    },
    kiss: {
        title: 'Первый поцелуй',
        icon: '💋',
        items: [
            { type: 'image', file: 'kiss.jpg', caption: 'Сосёмся <33', date: 'Надо будет в жизни повторить' },
            { type: 'image', file: 'kiss2.jpg', caption: 'Тут тоже <33', date: 'Ну тогда повторим' },
            { type: 'image', file: 'kiss3.jpg', caption: 'Заебись))', date: 'Да?)' }
        ]
    }
};

let currentMoment = 'minecraft';
let currentItems = [];
let currentItemIndex = 0;

// Переключение между моментами
document.querySelectorAll('.moment-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.moment-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        currentMoment = tab.dataset.moment;
        loadMomentItems(currentMoment);
    });
});

// Проверка существования файла (без CORS проблем)
function checkFileExists(filename) {
    return new Promise((resolve) => {
        // Для изображений
        if (filename.match(/\.(jpg|jpeg|png|gif|webp|bmp)$/i)) {
            const img = new Image();
            img.onload = () => {
                console.log(`✅ Найдено: ${filename}`);
                resolve(true);
            };
            img.onerror = () => {
                console.log(`❌ Не найдено: ${filename}`);
                resolve(false);
            };
            img.src = filename + '?t=' + new Date().getTime();
        } 
        // Для видео
        else if (filename.match(/\.(mp4|webm|ogg|mov)$/i)) {
            // Для видео всегда возвращаем true, чтобы оно отображалось
            console.log(`🎬 Видео: ${filename}`);
            resolve(true);
        }
        // Для всего остального
        else {
            resolve(false);
        }
    });
}

// Загрузка фото/видео для конкретного момента
async function loadMomentItems(momentKey) {
    const moment = moments[momentKey];
    
    momentPhotos.innerHTML = `
        <div class="photo-loading">
            <div class="loader-ring small"></div>
            <span>Загружаем ${moment.title}...</span>
        </div>
    `;
    
    // Проверяем существование файлов
    const loadedItems = [];
    
    for (let i = 0; i < moment.items.length; i++) {
        const item = moment.items[i];
        const exists = await checkFileExists(item.file);
        
        if (exists) {
            loadedItems.push({
                ...item,
                path: item.file,
                index: i + 1
            });
        } else {
            console.log(`Файл не найден (пропускаем): ${item.file}`);
        }
    }
    
    if (loadedItems.length === 0) {
        momentPhotos.innerHTML = `
            <div class="photo-error">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="8" x2="12" y2="12"/>
                    <circle cx="12" cy="16" r="0.5" fill="currentColor"/>
                </svg>
                <h3>Файлы не найдены</h3>
                <p>Положите в папку с сайтом:</p>
                <code>${moment.items.map(i => i.file).join(', ')}</code>
            </div>
        `;
        return;
    }
    
    currentItems = loadedItems;
    displayMomentItems(loadedItems, moment.title);
}

// Отображение фото/видео момента
function displayMomentItems(items, momentTitle) {
    momentPhotos.innerHTML = items.map((item, idx) => {
        const isVideo = item.type === 'video';
        
        // Для видео создаем элемент с постером
        if (isVideo) {
            return `
            <div class="photo-card video-card" data-item-index="${idx}" data-type="video" data-video-src="${item.file}">
                <div class="photo-number">${item.index}</div>
                <video 
                    src="${item.file}?t=${new Date().getTime()}" 
                    muted 
                    loop 
                    preload="auto"
                    style="width:100%; height:100%; object-fit:cover; background: #1a1a1a;"
                    poster=""
                ></video>
                <div class="video-indicator">
                    <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                        <polygon points="5 3 19 12 5 21 5 3" fill="white"/>
                    </svg>
                </div>
                ${item.duration ? `<span class="video-duration">${item.duration}</span>` : ''}
                <div class="photo-overlay">
                    <div class="photo-title">${item.caption}</div>
                    <div class="photo-date">${item.date}</div>
                </div>
            </div>
            `;
        } 
        // Для фото
        else {
            return `
            <div class="photo-card" data-item-index="${idx}" data-type="image">
                <div class="photo-number">${item.index}</div>
                <img src="${item.file}?t=${new Date().getTime()}" alt="${item.caption}" loading="lazy" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22 viewBox=%220 0 100 100%22><rect width=%22100%22 height=%22100%22 fill=%22%23333333%22/><text x=%2250%22 y=%2250%22 font-size=%2214%22 text-anchor=%22middle%22 fill=%22%23ff4d6d%22>Фото</text></svg>'">
                <div class="photo-overlay">
                    <div class="photo-title">${item.caption}</div>
                    <div class="photo-date">${item.date}</div>
                </div>
            </div>
            `;
        }
    }).join('');
    
    // Добавляем обработчики и запускаем видео
    document.querySelectorAll('.photo-card').forEach(card => {
        const video = card.querySelector('video');
        if (video) {
            // Загружаем видео
            video.load();
            
            // При наведении проигрываем
            card.addEventListener('mouseenter', () => {
                video.play().catch(e => console.log('Не удалось воспроизвести при наведении'));
            });
            
            // При уходе останавливаем и сбрасываем на первый кадр
            card.addEventListener('mouseleave', () => {
                video.pause();
                video.currentTime = 0;
            });
        }
        
        card.addEventListener('click', () => {
            const idx = parseInt(card.dataset.itemIndex);
            const type = card.dataset.type;
            
            if (type === 'video') {
                openVideoModal(idx);
            } else {
                openPhotoModal(idx);
            }
        });
    });
}

// Открыть модальное окно с фото
function openPhotoModal(index) {
    if (currentItems.length === 0) return;
    
    currentItemIndex = index;
    expandedPhoto.src = currentItems[index].file + '?t=' + new Date().getTime();
    updatePhotoCounter();
    photoModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Останавливаем видео если было открыто
    if (expandedVideo.src) {
        expandedVideo.pause();
    }
}

// Открыть модальное окно с видео
function openVideoModal(index) {
    if (currentItems.length === 0) return;
    
    currentItemIndex = index;
    const videoFile = currentItems[index].file;
    
    // Очищаем и загружаем новое видео
    expandedVideo.innerHTML = `<source src="${videoFile}?t=${new Date().getTime()}" type="video/mp4">`;
    expandedVideo.load();
    
    // Пытаемся воспроизвести
    expandedVideo.play().catch(e => {
        console.log('Автовоспроизведение заблокировано, нужно нажать play');
    });
    
    updateVideoCounter();
    videoModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function updatePhotoCounter() {
    const imageItems = currentItems.filter(item => item.type === 'image');
    const currentImageIndex = imageItems.findIndex(item => item.file === currentItems[currentItemIndex].file);
    photoCounter.textContent = `${currentImageIndex + 1} / ${imageItems.length}`;
}

function updateVideoCounter() {
    const videoItems = currentItems.filter(item => item.type === 'video');
    const currentVideoIndex = videoItems.findIndex(item => item.file === currentItems[currentItemIndex].file);
    videoCounter.textContent = `${currentVideoIndex + 1} / ${videoItems.length}`;
}

// Навигация по фото/видео
prevBtn.addEventListener('click', () => {
    if (currentItems.length === 0) return;
    
    const currentType = currentItems[currentItemIndex].type;
    let newIndex = currentItemIndex - 1;
    
    while (newIndex >= 0 && currentItems[newIndex].type !== currentType) {
        newIndex--;
    }
    
    if (newIndex >= 0) {
        currentItemIndex = newIndex;
        
        if (currentType === 'video') {
            expandedVideo.innerHTML = `<source src="${currentItems[currentItemIndex].file}?t=${new Date().getTime()}" type="video/mp4">`;
            expandedVideo.load();
            expandedVideo.play().catch(e => console.log('Автовоспроизведение заблокировано'));
            updateVideoCounter();
        } else {
            expandedPhoto.src = currentItems[currentItemIndex].file + '?t=' + new Date().getTime();
            updatePhotoCounter();
        }
    }
});

nextBtn.addEventListener('click', () => {
    if (currentItems.length === 0) return;
    
    const currentType = currentItems[currentItemIndex].type;
    let newIndex = currentItemIndex + 1;
    
    while (newIndex < currentItems.length && currentItems[newIndex].type !== currentType) {
        newIndex++;
    }
    
    if (newIndex < currentItems.length) {
        currentItemIndex = newIndex;
        
        if (currentType === 'video') {
            expandedVideo.innerHTML = `<source src="${currentItems[currentItemIndex].file}?t=${new Date().getTime()}" type="video/mp4">`;
            expandedVideo.load();
            expandedVideo.play().catch(e => console.log('Автовоспроизведение заблокировано'));
            updateVideoCounter();
        } else {
            expandedPhoto.src = currentItems[currentItemIndex].file + '?t=' + new Date().getTime();
            updatePhotoCounter();
        }
    }
});

// Закрытие модальных окон
closePhotoModal.addEventListener('click', () => {
    photoModal.classList.remove('active');
    document.body.style.overflow = '';
});

closeVideoModal.addEventListener('click', () => {
    videoModal.classList.remove('active');
    expandedVideo.pause();
    expandedVideo.currentTime = 0;
    expandedVideo.innerHTML = ''; // Очищаем видео
    document.body.style.overflow = '';
});

photoModal.addEventListener('click', (e) => {
    if (e.target === photoModal) {
        photoModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) {
        videoModal.classList.remove('active');
        expandedVideo.pause();
        expandedVideo.currentTime = 0;
        expandedVideo.innerHTML = '';
        document.body.style.overflow = '';
    }
});

// Клавиатурная навигация
document.addEventListener('keydown', (e) => {
    if (photoModal.classList.contains('active')) {
        if (e.key === 'ArrowLeft') {
            prevBtn.click();
        } else if (e.key === 'ArrowRight') {
            nextBtn.click();
        } else if (e.key === 'Escape') {
            closePhotoModal.click();
        }
    } else if (videoModal.classList.contains('active')) {
        if (e.key === 'Escape') {
            closeVideoModal.click();
        }
    }
});

// Загружаем первый момент при старте
loadMomentItems('minecraft');

// ========== КАЧЕСТВА ==========
const qualities = [
    {
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8" r="4"/><path d="M5.5 20v-2a6.5 6.5 0 0 1 13 0v2"/></svg>',
        title: 'Твоя улыбка',
        description: 'Освещает даже самую мрачную тьму'
    },
    {
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><path d="M12 3v12m0 0l-3-3m3 3l3-3"/></svg>',
        title: 'Твоя забота',
        description: 'Ты всегда рядом, даже на расстоянии'
    },
    {
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>',
        title: 'Твой смех',
        description: 'Лучший звук в мире'
    },
    {
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
        title: 'Твоё сердце',
        description: 'Самое доброе, что я встречал'
    },
    {
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
        title: 'Наше время',
        description: '496 дней пролетели как миг'
    },
    {
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M12 22V12"/></svg>',
        title: 'Наше будущее',
        description: 'Ещё тысячи дней впереди'
    }
];

const qualitiesGrid = document.getElementById('qualitiesGrid');
qualities.forEach((quality, index) => {
    const card = document.createElement('div');
    card.className = 'quality-card';
    card.innerHTML = `
        <div class="quality-icon">${quality.icon}</div>
        <h3 class="quality-title">${quality.title}</h3>
        <p class="quality-description">${quality.description}</p>
    `;
    
    card.addEventListener('click', () => {
        card.classList.toggle('active');
        card.style.transform = 'scale(0.98)';
        setTimeout(() => card.style.transform = '', 200);
    });
    
    qualitiesGrid.appendChild(card);
});

// ========== ПИСЬМО ==========
const letterModal = document.getElementById('letterModal');
const revealBtn = document.getElementById('revealLetterBtn');
const closeBtn = document.querySelector('#letterModal .modal-close');

revealBtn.addEventListener('click', () => {
    letterModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

closeBtn.addEventListener('click', () => {
    letterModal.classList.remove('active');
    document.body.style.overflow = '';
});

letterModal.addEventListener('click', (e) => {
    if (e.target === letterModal) {
        letterModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ========== ПРОСТЫЕ АНИМИРОВАННЫЕ СЕРДЕЧКИ ==========
function initFloatingHearts() {
    // Создаем контейнер для сердечек
    const heartsContainer = document.createElement('div');
    heartsContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 9999;
    `;
    document.body.appendChild(heartsContainer);
    
    // Создаем 10 плавающих сердечек
    for (let i = 0; i < 10; i++) {
        createHeart(heartsContainer, i);
    }
    
    function createHeart(container, index) {
        const heart = document.createElement('div');
        
        // Случайные позиции
        const positions = [
            { top: '10%', left: '5%' },
            { top: '70%', left: '90%' },
            { top: '30%', left: '85%' },
            { top: '80%', left: '15%' },
            { top: '20%', left: '45%' },
            { top: '60%', left: '25%' },
            { top: '40%', left: '65%' },
            { top: '85%', left: '75%' },
            { top: '15%', left: '80%' },
            { top: '50%', left: '35%' }
        ];
        
        const pos = positions[index] || positions[0];
        const delay = index * 0.5;
        const duration = 8 + index;
        
        heart.style.cssText = `
            position: absolute;
            ${pos.top ? `top: ${pos.top};` : ''}
            ${pos.left ? `left: ${pos.left};` : ''}
            width: 60px;
            height: 60px;
            opacity: 0.5;
            animation: floatHeart ${duration}s ease-in-out infinite;
            animation-delay: ${delay}s;
            filter: drop-shadow(0 0 15px #ff4d6d);
        `;
        
        // Рисуем сердечко через canvas
        const canvas = document.createElement('canvas');
        canvas.width = 60;
        canvas.height = 60;
        
        const ctx = canvas.getContext('2d');
        
        function drawHeart(scale = 1) {
            ctx.clearRect(0, 0, 60, 60);
            ctx.save();
            ctx.translate(30, 30);
            ctx.scale(scale, scale);
            
            // Градиент для сердечка
            const gradient = ctx.createLinearGradient(-15, -15, 15, 15);
            gradient.addColorStop(0, '#ff4d6d');
            gradient.addColorStop(1, '#ff8fa3');
            
            ctx.shadowColor = '#ff4d6d';
            ctx.shadowBlur = 20;
            ctx.fillStyle = gradient;
            
            // Рисуем сердечко
            ctx.beginPath();
            ctx.moveTo(0, 15);
            ctx.bezierCurveTo(-10, -5, -20, 5, 0, 20);
            ctx.bezierCurveTo(20, 5, 10, -5, 0, 15);
            ctx.fill();
            ctx.restore();
        }
        
        drawHeart();
        heart.appendChild(canvas);
        container.appendChild(heart);
        
        // Анимация пульсации
        let pulse = 0;
        setInterval(() => {
            pulse += 0.02;
            const scale = 1 + Math.sin(pulse) * 0.1;
            drawHeart(scale);
        }, 50);
    }
    
    // Добавляем анимацию в стили
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatHeart {
            0%, 100% {
                transform: translateY(0) rotate(0deg);
            }
            33% {
                transform: translateY(-20px) rotate(5deg);
            }
            66% {
                transform: translateY(10px) rotate(-3deg);
            }
        }
    `;
    document.head.appendChild(style);
}

// Запускаем после загрузки страницы
setTimeout(initFloatingHearts, 2000);