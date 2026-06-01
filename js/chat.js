import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-auth.js";
import { getFirestore, collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-firestore.js";
import { firebaseConfig } from "./config.js";

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const messagesContainer = document.getElementById('messages');
const sendForm = document.getElementById('send-form');
const msgInput = document.getElementById('msg-input');
const userEmailDisplay = document.getElementById('current-user-email');
const logoutBtn = document.getElementById('logout-btn');

let currentUser = null;

// Проверка авторизации
onAuthStateChanged(auth, (user) => {
    if (user) {
        currentUser = user;
        userEmailDisplay.innerText = user.email;
        loadMessages();
    } else {
        window.location.href = 'auth.html';
    }
});

// Выход
logoutBtn.addEventListener('click', () => {
    signOut(auth);
});

// Загрузка сообщений в реальном времени
function loadMessages() {
    const q = query(collection(db, "messages"), orderBy("createdAt", "asc"));
    
    onSnapshot(q, (snapshot) => {
        messagesContainer.innerHTML = '';
        snapshot.forEach((doc) => {
            const data = doc.data();
            displayMessage(data);
        });
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    });
}

// Отображение сообщения
function displayMessage(data) {
    const isSent = data.uid === currentUser.uid;
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${isSent ? 'sent' : 'received'}`;
    
    const time = data.createdAt ? new Date(data.createdAt.seconds * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '...';
    
    msgDiv.innerHTML = `
        <div class="message-text"><strong>${data.email.split('@')[0]}:</strong> ${data.text}</div>
        <div class="message-info">${time}</div>
    `;
    
    messagesContainer.appendChild(msgDiv);
}

// Отправка сообщения
sendForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = msgInput.value.trim();
    
    if (text && currentUser) {
        try {
            await addDoc(collection(db, "messages"), {
                text: text,
                uid: currentUser.uid,
                email: currentUser.email,
                createdAt: serverTimestamp()
            });
            msgInput.value = '';
        } catch (error) {
            console.error("Ошибка при отправке:", error);
        }
    }
});
