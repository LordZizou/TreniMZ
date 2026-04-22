# Progetto BinarioLive - Design

## Struttura File (Stile Studente)

```text
/
├── index.php           (Pagina principale - Dashboard)
├── stazione.php        (Dettaglio stazione - Arrivi/Partenze)
├── treno.php           (Dettaglio treno - Mappa e percorso)
├── api/
│   ├── stazioni.php    (Proxy per ricerca stazioni)
│   ├── tabellone.php   (Proxy per arrivi/partenze)
│   ├── info_treno.php  (Proxy per andamento treno)
│   ├── news.php        (Proxy per notizie)
│   └── meteo.php       (Proxy per dati meteo)
├── css/
│   └── style.css       (CSS Moderno con variabili Light/Dark)
├── js/
│   ├── main.js         (Logica generale e autocompletamento)
│   ├── mappa.js        (Integrazione Leaflet)
│   └── utils.js        (Funzioni di supporto)
├── db.php              (Connessione database MariaDB)
└── setup_db.sql        (Script creazione database)
```

## Schema Database (Semplice)

Il database verrà usato principalmente per loggare le ricerche o salvare preferenze se necessario, ma come richiesto, molte info staranno in `localStorage`.

```sql
CREATE DATABASE IF NOT EXISTS binariolive;
USE binariolive;

-- Tabella per contatore visite o statistiche semplici
CREATE TABLE IF NOT EXISTS statistiche (
    id INT AUTO_INCREMENT PRIMARY KEY,
    azione VARCHAR(255),
    valore VARCHAR(255),
    data_ora TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Scelte Tecniche
- **PHP**: Usato come proxy per evitare problemi di CORS con le API di ViaggiaTreno.
- **CSS**: Uso di `root` variables per il tema.
- **Leaflet**: Caricato via CDN.
- **Lingua**: Gestita tramite parametro GET o sessione.
