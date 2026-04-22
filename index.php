<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>BinarioLive - Monitoraggio Treni in Tempo Reale</title>
    
    <!-- CSS -->
    <link rel="stylesheet" href="css/style.css">
    
    <!-- Leaflet CSS -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css" />
    
    <!-- Font Awesome per le icone (opzionale, ma utile) -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
</head>
<body>
    <!-- Header -->
    <header>
        <h1>🚂 BinarioLive</h1>
        <div class="controls">
            <button id="theme-toggle" class="theme-toggle">🌙 Tema Scuro</button>
            <select id="lang-select" class="lang-select">
                <option value="it">Italiano</option>
                <option value="en">English</option>
            </select>
        </div>
    </header>

    <!-- Container principale -->
    <div class="container">
        <!-- Sezione di ricerca -->
        <div class="search-section">
            <h2>Cerca una Stazione</h2>
            <div style="position: relative;">
                <input 
                    type="text" 
                    id="search-input" 
                    class="search-input" 
                    placeholder="Scrivi il nome di una stazione..."
                    autocomplete="off"
                >
                <div id="autocomplete-list" class="autocomplete-list"></div>
            </div>
        </div>

        <!-- Stazioni recenti -->
        <div id="recent-stations" style="margin-bottom: 30px;"></div>

        <!-- Sezione principale (si riempie dopo la ricerca) -->
        <div id="main-content">
            <p style="text-align: center; color: #999;">Seleziona una stazione per iniziare</p>
        </div>

        <!-- Statistiche -->
        <div class="stats-section" id="stats-container"></div>

        <!-- Tabella Partenze -->
        <div style="margin-bottom: 30px;">
            <h2 style="color: #0066cc; margin-bottom: 15px;">Partenze</h2>
            <div id="departures-table"></div>
        </div>

        <!-- Tabella Arrivi -->
        <div style="margin-bottom: 30px;">
            <h2 style="color: #0066cc; margin-bottom: 15px;">Arrivi</h2>
            <div id="arrivals-table"></div>
        </div>

        <!-- Mappa -->
        <div style="margin-bottom: 30px;">
            <h2 style="color: #0066cc; margin-bottom: 15px;">Mappa Treni</h2>
            <div id="mappa"></div>
        </div>

        <!-- Notizie -->
        <div class="news-section">
            <h2>Notizie dalla Rete</h2>
            <div id="news-container"></div>
        </div>

        <!-- Meteo -->
        <div style="margin-bottom: 30px;">
            <h2 style="color: #0066cc; margin-bottom: 15px;">Meteo</h2>
            <div class="stats-section" id="weather-container"></div>
        </div>
    </div>

    <!-- Script -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"></script>
    <script src="js/utils.js"></script>
    <script src="js/main.js"></script>
    <script src="js/mappa.js"></script>
</body>
</html>
