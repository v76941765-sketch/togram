// Проверка: запущен ли файл через сервер
if (window.location.protocol === 'file:') {
    alert("ВНИМАНИЕ: Firebase не будет работать, если просто открыть файл двойным кликом. \n\nИспользуйте локальный сервер (например, расширение 'Live Server' в VS Code) или выложите сайт на хостинг (GitHub Pages, Netlify).");
}

import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-auth.js";
import { firebaseConfig } from "./config.js";

// Проверка конфига
if (firebaseConfig.apiKey === "YOUR_API_KEY") {
    console.error("Firebase Config не настроен! Замените заглушки в js/config.js на ваши ключи из Firebase Console.");
}

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const authForm = document.getElementById('auth-form');
const authTitle = document.getElementById('auth-title');
const authBtn = document.getElementById('auth-btn');
const toggleLink = document.getElementById('toggle-link');
const toggleText = document.getElementById('toggle-text');
const authError = document.getElementById('auth-error');

let isLogin = true;

// Переключение между Входом и Регистрацией
toggleLink.addEventListener('click', () => {
    isLogin = !isLogin;
    authTitle.innerText = isLogin ? 'Войти' : 'Регистрация';
    authBtn.innerText = isLogin ? 'Войти' : 'Создать аккаунт';
    toggleLink.innerText = isLogin ? 'Зарегистрироваться' : 'Войти';
    toggleText.innerText = isLogin ? 'Нет аккаунта?' : 'Уже есть аккаунт?';
    authError.innerText = '';
});

// Обработка формы
authForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // Это предотвращает перезагрузку страницы
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    authError.innerText = 'Загрузка...';
    authError.style.color = 'white';

    try {
        if (isLogin) {
            console.log("Попытка входа...");
            await signInWithEmailAndPassword(auth, email, password);
        } else {
            console.log("Попытка регистрации...");
            await createUserWithEmailAndPassword(auth, email, password);
        }
        console.log("Успех! Перенаправление...");
        window.location.href = 'index.html';
    } catch (error) {
        console.error("Ошибка Firebase:", error);
        authError.style.color = 'var(--error-color)';
        if (error.code === 'auth/invalid-api-key') {
            authError.innerText = 'Ошибка: Неверный API ключ в js/config.js';
        } else {
            authError.innerText = 'Ошибка: ' + error.message;
        }
    }
});

// Проверка состояния авторизации
onAuthStateChanged(auth, (user) => {
    if (user && window.location.pathname.includes('auth.html')) {
        window.location.href = 'index.html';
    }
});
