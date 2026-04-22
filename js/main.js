// BinarioLive - JavaScript principale
// Qui c'è tutta la logica per il funzionamento del sito!

// Variabili globali
let currentLanguage = localStorage.getItem('language') || 'it';
let isDarkMode = localStorage.getItem('darkMode') === 'true';
let selectedStation = null;
let selectedStationCode = null;

// Traduzioni semplici (uno studente non userebbe un file di configurazione complesso!)
const translations = {
    it: {
        search_station: 'Cerca una stazione',
        arrivals: 'Arrivi',
        departures: 'Partenze',
        train_number: 'Numero Treno',
        destination: 'Destinazione',
        scheduled_time: 'Orario Previsto',
        actual_time: 'Orario Effettivo',
        delay: 'Ritardo',
        status: 'Stato',
        on_time: 'In orario',
        delayed: 'Ritardato',
        cancelled: 'Cancellato',
        circulating_trains: 'Treni Circolanti',
        news: 'Notizie',
        weather: 'Meteo',
        map: 'Mappa',
        select_station: 'Seleziona una stazione per iniziare'
    },
    en: {
        search_station: 'Search a station',
        arrivals: 'Arrivals',
        departures: 'Departures',
        train_number: 'Train Number',
        destination: 'Destination',
        scheduled_time: 'Scheduled Time',
        actual_time: 'Actual Time',
        delay: 'Delay',
        status: 'Status',
        on_time: 'On time',
        delayed: 'Delayed',
        cancelled: 'Cancelled',
        circulating_trains: 'Circulating Trains',
        news: 'News',
        weather: 'Weather',
        map: 'Map',
        select_station: 'Select a station to start'
    }
};

// Funzione per tradurre un testo
function t(key) {
    return translations[currentLanguage][key] || key;
}

// Quando il documento è caricato, inizializzo tutto
document.addEventListener('DOMContentLoaded', function() {
    // Applico il tema scuro se era attivo
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    }

    // Inizializzo gli event listener
    setupEventListeners();

    // Carico le ultime stazioni cercate da localStorage
    loadRecentStations();
});

// Setup degli event listener
function setupEventListeners() {
    const searchInput = document.getElementById('search-input');
    const themeToggle = document.getElementById('theme-toggle');
    const langSelect = document.getElementById('lang-select');

    // Evento per la ricerca delle stazioni (mentre digito)
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.trim();
            if (query.length > 2) {
                searchStations(query);
            } else {
                hideAutocomplete();
            }
        });
    }

    // Evento per il cambio tema
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            toggleTheme();
        });
    }

    // Evento per il cambio lingua
    if (langSelect) {
        langSelect.addEventListener('change', function() {
            currentLanguage = this.value;
            localStorage.setItem('language', currentLanguage);
            // Ricarico la pagina per applicare le traduzioni
            location.reload();
        });
    }
}

// Funzione per cercare le stazioni
function searchStations(query) {
    // Faccio una chiamata AJAX al nostro proxy PHP
    fetch(`api/stazioni.php?q=${encodeURIComponent(query)}`)
        .then(response => response.json())
        .then(data => {
            showAutocomplete(data);
        })
        .catch(error => {
            console.error('Errore nella ricerca:', error);
        });
}

// Funzione per mostrare l'autocomplete
function showAutocomplete(stations) {
    const autocompleteList = document.getElementById('autocomplete-list');
    
    if (!autocompleteList) return;

    // Pulisco la lista precedente
    autocompleteList.innerHTML = '';

    // Se non ci sono risultati, non mostro niente
    if (stations.length === 0) {
        hideAutocomplete();
        return;
    }

    // Aggiungo ogni stazione alla lista
    stations.forEach(station => {
        const item = document.createElement('div');
        item.className = 'autocomplete-item';
        item.textContent = station.name;
        item.addEventListener('click', function() {
            selectStation(station.name, station.code);
        });
        autocompleteList.appendChild(item);
    });

    // Mostro la lista
    autocompleteList.classList.add('show');
}

// Funzione per nascondere l'autocomplete
function hideAutocomplete() {
    const autocompleteList = document.getElementById('autocomplete-list');
    if (autocompleteList) {
        autocompleteList.classList.remove('show');
    }
}

// Funzione per selezionare una stazione
function selectStation(stationName, stationCode) {
    selectedStation = stationName;
    selectedStationCode = stationCode;

    // Aggiorno il valore dell'input
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.value = stationName;
    }

    // Nascondo l'autocomplete
    hideAutocomplete();

    // Salvo la stazione in localStorage (ultime ricerche)
    saveRecentStation(stationName, stationCode);

    // Carico i dati della stazione (arrivi e partenze)
    loadStationData(stationCode);
}

// Funzione per caricare i dati di una stazione
function loadStationData(stationCode) {
    // Mostro un indicatore di caricamento
    showLoading();

    // Carico le partenze
    fetch(`api/tabellone.php?stazione=${stationCode}&tipo=partenze`)
        .then(response => response.json())
        .then(data => {
            displayTrains(data, 'departures');
        })
        .catch(error => {
            console.error('Errore nel caricamento delle partenze:', error);
        });

    // Carico gli arrivi
    fetch(`api/tabellone.php?stazione=${stationCode}&tipo=arrivi`)
        .then(response => response.json())
        .then(data => {
            displayTrains(data, 'arrivals');
        })
        .catch(error => {
            console.error('Errore nel caricamento degli arrivi:', error);
        });

    // Carico le notizie
    loadNews();

    // Carico i dati meteo
    loadWeather();

    // Carico le statistiche
    loadStatistics();
}

// Funzione per mostrare i treni in una tabella
function displayTrains(trains, type) {
    const container = document.getElementById(type === 'departures' ? 'departures-table' : 'arrivals-table');
    
    if (!container) return;

    // Pulisco il contenitore
    container.innerHTML = '';

    // Se non ci sono treni, mostro un messaggio
    if (!trains || trains.length === 0) {
        container.innerHTML = '<p>Nessun treno trovato.</p>';
        return;
    }

    // Creo la tabella
    let html = `<table class="trains-table">
        <thead>
            <tr>
                <th>${t('train_number')}</th>
                <th>${t('destination')}</th>
                <th>${t('scheduled_time')}</th>
                <th>${t('actual_time')}</th>
                <th>${t('delay')}</th>
                <th>${t('status')}</th>
            </tr>
        </thead>
        <tbody>`;

    trains.forEach(train => {
        const scheduledTime = formatTime(train.orarioTeorico);
        const actualTime = train.orarioEffettivo ? formatTime(train.orarioEffettivo) : '-';
        const delay = train.ritardo ? train.ritardo + ' min' : '0 min';
        const status = getTrainStatus(train);

        html += `<tr onclick="showTrainDetails('${train.numeroTreno}', '${selectedStationCode}', '${train.dataPartenza}')">
            <td>${train.numeroTreno}</td>
            <td>${train.destinazione}</td>
            <td>${scheduledTime}</td>
            <td>${actualTime}</td>
            <td>${delay}</td>
            <td><span class="status-badge ${getStatusClass(status)}">${status}</span></td>
        </tr>`;
    });

    html += `</tbody></table>`;
    container.innerHTML = html;
}

// Funzione per ottenere lo stato del treno
function getTrainStatus(train) {
    if (train.statoTreno === 'Cancellato') {
        return t('cancelled');
    } else if (train.ritardo > 0) {
        return t('delayed');
    } else {
        return t('on_time');
    }
}

// Funzione per ottenere la classe CSS dello stato
function getStatusClass(status) {
    if (status === t('on_time')) {
        return 'status-on-time';
    } else if (status === t('delayed')) {
        return 'status-delayed';
    } else {
        return 'status-cancelled';
    }
}

// Funzione per formattare il timestamp
function formatTime(timestamp) {
    if (!timestamp) return '-';
    // L'API di Trenitalia a volte ritorna timestamp in millisecondi
    const date = new Date(timestamp);
    return date.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
}

// Funzione per mostrare i dettagli di un treno
function showTrainDetails(trainNumber, stationCode, departureDate) {
    // Qui potremmo aprire una modale con i dettagli del treno
    // Per ora, facciamo una semplice chiamata all'API per mostrare il percorso
    console.log('Mostrando dettagli del treno:', trainNumber);
    
    // Carico i dati del treno
    fetch(`api/info_treno.php?numeroTreno=${trainNumber}&stazionePartenza=${stationCode}&dataPartenza=${departureDate}`)
        .then(response => response.json())
        .then(data => {
            // Qui potremmo mostrare una modale o una nuova pagina con i dettagli
            console.log('Dati del treno:', data);
            // Per ora, facciamo un alert semplice
            alert('Dettagli del treno ' + trainNumber + ': ' + JSON.stringify(data));
        })
        .catch(error => {
            console.error('Errore nel caricamento dei dettagli del treno:', error);
        });
}

// Funzione per caricare le notizie
function loadNews() {
    fetch(`api/news.php?lang=${currentLanguage}`)
        .then(response => response.json())
        .then(data => {
            displayNews(data);
        })
        .catch(error => {
            console.error('Errore nel caricamento delle notizie:', error);
        });
}

// Funzione per mostrare le notizie
function displayNews(news) {
    const newsContainer = document.getElementById('news-container');
    if (!newsContainer) return;

    newsContainer.innerHTML = '';

    if (!news || news.length === 0) {
        newsContainer.innerHTML = '<p>Nessuna notizia disponibile.</p>';
        return;
    }

    news.slice(0, 5).forEach(item => {
        const newsItem = document.createElement('div');
        newsItem.className = 'news-item';
        newsItem.innerHTML = `
            <h4>${item.titolo || 'Notizia'}</h4>
            <p>${item.descrizione || 'Nessuna descrizione disponibile.'}</p>
        `;
        newsContainer.appendChild(newsItem);
    });
}

// Funzione per caricare i dati meteo
function loadWeather() {
    fetch('api/meteo.php')
        .then(response => response.json())
        .then(data => {
            displayWeather(data);
        })
        .catch(error => {
            console.error('Errore nel caricamento del meteo:', error);
        });
}

// Funzione per mostrare il meteo
function displayWeather(weather) {
    const weatherContainer = document.getElementById('weather-container');
    if (!weatherContainer) return;

    weatherContainer.innerHTML = '';

    if (!weather || weather.length === 0) {
        weatherContainer.innerHTML = '<p>Dati meteo non disponibili.</p>';
        return;
    }

    weather.slice(0, 3).forEach(item => {
        const weatherItem = document.createElement('div');
        weatherItem.className = 'stat-card';
        weatherItem.innerHTML = `
            <h3>${item.localita || 'Città'}</h3>
            <p>${item.descrizione || 'Nessuna descrizione'}</p>
            <p>Temp: ${item.temperatura || '-'}°C</p>
        `;
        weatherContainer.appendChild(weatherItem);
    });
}

// Funzione per caricare le statistiche
function loadStatistics() {
    fetch('api/statistiche.php')
        .then(response => response.json())
        .then(data => {
            displayStatistics(data);
        })
        .catch(error => {
            console.error('Errore nel caricamento delle statistiche:', error);
        });
}

// Funzione per mostrare le statistiche
function displayStatistics(stats) {
    const statsContainer = document.getElementById('stats-container');
    if (!statsContainer) return;

    statsContainer.innerHTML = '';

    if (stats && stats.trainiCircolanti) {
        const statCard = document.createElement('div');
        statCard.className = 'stat-card';
        statCard.innerHTML = `
            <h3>${t('circulating_trains')}</h3>
            <div class="number">${stats.trainiCircolanti}</div>
        `;
        statsContainer.appendChild(statCard);
    }
}

// Funzione per salvare una stazione nelle ricerche recenti
function saveRecentStation(stationName, stationCode) {
    let recent = JSON.parse(localStorage.getItem('recentStations') || '[]');
    
    // Rimuovo la stazione se è già presente (per evitare duplicati)
    recent = recent.filter(s => s.code !== stationCode);
    
    // Aggiungo la stazione all'inizio della lista
    recent.unshift({ name: stationName, code: stationCode });
    
    // Tengo solo le ultime 5 stazioni
    recent = recent.slice(0, 5);
    
    // Salvo in localStorage
    localStorage.setItem('recentStations', JSON.stringify(recent));
}

// Funzione per caricare le stazioni recenti
function loadRecentStations() {
    const recent = JSON.parse(localStorage.getItem('recentStations') || '[]');
    const recentContainer = document.getElementById('recent-stations');
    
    if (!recentContainer || recent.length === 0) return;

    recentContainer.innerHTML = '<h3>Stazioni Recenti</h3>';
    
    recent.forEach(station => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-secondary';
        btn.textContent = station.name;
        btn.addEventListener('click', function() {
            selectStation(station.name, station.code);
        });
        recentContainer.appendChild(btn);
    });
}

// Funzione per cambiare il tema
function toggleTheme() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
}

// Funzione per mostrare un indicatore di caricamento
function showLoading() {
    const container = document.getElementById('main-content');
    if (container) {
        container.innerHTML = '<div class="spinner"></div>';
    }
}
