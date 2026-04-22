# BinarioLive 🚂

Una WebApp moderna per il monitoraggio dei treni italiani in tempo reale, basata sulle API non ufficiali di Trenitalia (ViaggiaTreno).

## Caratteristiche

- **Ricerca Stazioni**: Autocompletamento in tempo reale mentre digiti il nome della stazione.
- **Tabellone Arrivi/Partenze**: Visualizza tutti i treni in arrivo e in partenza da una stazione selezionata.
- **Informazioni Treno**: Dettagli completi sul percorso, le fermate e l'orario di ogni treno.
- **Mappa Interattiva**: Visualizza il percorso del treno su una mappa con Leaflet.
- **Notizie in Tempo Reale**: Ultime notizie dalla rete ferroviaria italiana.
- **Dati Meteo**: Informazioni meteorologiche per le principali città.
- **Tema Scuro/Chiaro**: Interfaccia moderna con supporto per il tema scuro.
- **Multilingue**: Supporto per italiano e inglese.
- **Responsive**: Funziona perfettamente su desktop e smartphone.

## Stack Tecnologico

| Componente | Tecnologia |
|-----------|-----------|
| Backend | PHP |
| Database | MariaDB |
| Frontend | HTML5, CSS3, JavaScript (Vanilla) |
| Mappe | Leaflet.js |
| API | Trenitalia (ViaggiaTreno) |
| Comunicazione | AJAX (Fetch API) + JSON |

## Installazione

### Prerequisiti

- PHP 7.4 o superiore
- MariaDB 10.3 o superiore
- Un server web (Apache, Nginx, ecc.)

### Passi di Installazione

1. **Clona il repository**
   ```bash
   git clone https://github.com/LordZizou/TreniMZ.git
   cd TreniMZ
   ```

2. **Crea il database**
   ```bash
   mysql -u root -p < setup_db.sql
   ```

3. **Configura la connessione al database**
   Modifica il file `db.php` con le tue credenziali MariaDB.

4. **Avvia il server**
   ```bash
   php -S localhost:8000
   ```

5. **Accedi all'applicazione**
   Apri il browser e vai a `http://localhost:8000`

## Struttura del Progetto

```
TreniMZ/
├── index.php              # Pagina principale
├── db.php                 # Connessione al database
├── setup_db.sql           # Script di creazione database
├── api/
│   ├── stazioni.php       # Ricerca stazioni
│   ├── tabellone.php      # Arrivi/Partenze
│   ├── info_treno.php     # Dettagli treno
│   ├── news.php           # Notizie
│   ├── meteo.php          # Dati meteo
│   └── statistiche.php    # Statistiche
├── css/
│   └── style.css          # Stili CSS moderni
├── js/
│   ├── main.js            # Logica principale
│   ├── mappa.js           # Integrazione Leaflet
│   └── utils.js           # Funzioni di utilità
└── README.md              # Questo file
```

## Utilizzo

### Ricerca di una Stazione

1. Digita il nome della stazione nel campo di ricerca.
2. Seleziona la stazione dal dropdown che appare.
3. La pagina si aggiornerà automaticamente mostrando gli arrivi e le partenze.

### Visualizzazione del Percorso di un Treno

1. Clicca su un treno dalla tabella.
2. La mappa si aggiornerà mostrando il percorso completo del treno.
3. Puoi vedere la posizione attuale del treno e tutte le fermate.

### Cambio Tema

Clicca il pulsante "🌙 Tema Scuro" nell'header per attivare/disattivare il tema scuro.

### Cambio Lingua

Seleziona la lingua dal dropdown nell'header.

## API Utilizzate

Tutte le API sono fornite da Trenitalia (ViaggiaTreno):

- `autocompletaStazione/[stringa]` - Autocompletamento stazioni
- `partenze/[codiceStazione]/[timestamp]` - Partenze da una stazione
- `arrivi/[codiceStazione]/[timestamp]` - Arrivi a una stazione
- `andamentoTreno/[codiceStazione]/[numeroTreno]/[timestamp]` - Dettagli treno
- `news/0/[lingua]` - Notizie
- `datimeteo/0` - Dati meteo
- `statistiche/[timestamp]` - Statistiche treni circolanti

## Note Importanti

- Questa applicazione utilizza le API non ufficiali di Trenitalia.
- Le API potrebbero cambiare o diventare non disponibili in qualsiasi momento.
- Usa questa applicazione a scopo educativo e di studio.

## Autore

Sviluppato da uno studente appassionato di treni e programmazione! 🚂💻

## Licenza

Questo progetto è distribuito sotto licenza MIT.

## Contributi

Se hai suggerimenti o vuoi contribuire al progetto, sentiti libero di aprire una issue o un pull request!

---

**BinarioLive** - Monitora i tuoi treni in tempo reale! 🚂✨
