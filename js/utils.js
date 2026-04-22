// BinarioLive - Funzioni di utilità
// Qui ci sono le funzioni che uso in più posti

// Funzione per fare una richiesta AJAX (anche se uso fetch, questa è per compatibilità)
function makeRequest(url, method = 'GET', data = null) {
    const options = {
        method: method,
        headers: {
            'Content-Type': 'application/json'
        }
    };

    if (data && method !== 'GET') {
        options.body = JSON.stringify(data);
    }

    return fetch(url, options)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Errore HTTP: ${response.status}`);
            }
            return response.json();
        })
        .catch(error => {
            console.error('Errore nella richiesta:', error);
            return null;
        });
}

// Funzione per formattare una data
function formatDate(timestamp) {
    if (!timestamp) return '-';
    const date = new Date(timestamp);
    return date.toLocaleDateString('it-IT');
}

// Funzione per formattare un'ora
function formatTime(timestamp) {
    if (!timestamp) return '-';
    const date = new Date(timestamp);
    return date.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
}

// Funzione per formattare data e ora insieme
function formatDateTime(timestamp) {
    if (!timestamp) return '-';
    const date = new Date(timestamp);
    return date.toLocaleString('it-IT');
}

// Funzione per calcolare il ritardo in minuti
function calculateDelay(scheduled, actual) {
    if (!scheduled || !actual) return 0;
    const scheduledDate = new Date(scheduled);
    const actualDate = new Date(actual);
    return Math.round((actualDate - scheduledDate) / 60000); // Converto in minuti
}

// Funzione per salvare qualcosa in localStorage
function saveToLocalStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error('Errore nel salvataggio in localStorage:', error);
        return false;
    }
}

// Funzione per caricare qualcosa da localStorage
function loadFromLocalStorage(key, defaultValue = null) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : defaultValue;
    } catch (error) {
        console.error('Errore nel caricamento da localStorage:', error);
        return defaultValue;
    }
}

// Funzione per mostrare una notifica
function showNotification(message, type = 'info', duration = 3000) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background-color: ${type === 'error' ? '#ff0000' : type === 'success' ? '#00cc00' : '#0066cc'};
        color: white;
        border-radius: 5px;
        z-index: 9999;
        animation: slideIn 0.3s ease-in-out;
    `;

    document.body.appendChild(notification);

    // Rimuovo la notifica dopo il tempo specificato
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in-out';
        setTimeout(() => notification.remove(), 300);
    }, duration);
}

// Funzione per validare un'email (semplice, come farebbe uno studente!)
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Funzione per validare un numero di treno
function isValidTrainNumber(number) {
    // Un numero di treno è di solito numerico
    return /^\d+$/.test(number);
}

// Funzione per ottenere il codice della stazione da un nome
function getStationCode(stationName) {
    // Questa funzione farebbe una ricerca nel database o nell'API
    // Per ora, è un placeholder
    return null;
}

// Funzione per convertire un timestamp in millisecondi a secondi
function millisecondsToSeconds(ms) {
    return Math.floor(ms / 1000);
}

// Funzione per convertire secondi a millisecondi
function secondsToMilliseconds(seconds) {
    return seconds * 1000;
}

// Funzione per ottenere il giorno della settimana
function getDayOfWeek(timestamp) {
    const days = ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'];
    const date = new Date(timestamp);
    return days[date.getDay()];
}

// Funzione per controllare se una data è oggi
function isToday(timestamp) {
    const today = new Date();
    const date = new Date(timestamp);
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
}

// Funzione per controllare se una data è domani
function isTomorrow(timestamp) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const date = new Date(timestamp);
    return date.getDate() === tomorrow.getDate() &&
           date.getMonth() === tomorrow.getMonth() &&
           date.getFullYear() === tomorrow.getFullYear();
}

// Funzione per ottenere il numero di giorni tra due date
function daysBetween(date1, date2) {
    const oneDay = 24 * 60 * 60 * 1000;
    return Math.round(Math.abs((date1 - date2) / oneDay));
}

// Funzione per aggiungere giorni a una data
function addDays(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
}

// Funzione per ottenere l'ora corrente in formato HH:MM
function getCurrentTime() {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

// Funzione per ottenere la data corrente in formato DD/MM/YYYY
function getCurrentDate() {
    const now = new Date();
    return `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
}
