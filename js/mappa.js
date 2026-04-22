// BinarioLive - Mappa con Leaflet
// Questo file gestisce la mappa e il percorso dei treni

let map = null;
let trainMarker = null;
let routePolyline = null;
let stationMarkers = [];

// Funzione per inizializzare la mappa
function initMap() {
    // Creo la mappa centrata su Roma, Italia
    map = L.map('mappa').setView([41.9028, 12.4964], 6);

    // Aggiungo il layer di OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);
}

// Funzione per mostrare il percorso di un treno
function showTrainRoute(trainData) {
    // Se c'è già un percorso, lo rimuovo
    if (routePolyline) {
        map.removeLayer(routePolyline);
    }

    // Rimuovo i marker delle stazioni precedenti
    stationMarkers.forEach(marker => map.removeLayer(marker));
    stationMarkers = [];

    // Se non ci sono fermate, non faccio niente
    if (!trainData.fermate || trainData.fermate.length === 0) {
        return;
    }

    // Creo un array di coordinate per il percorso
    let coordinates = [];

    // Aggiungo un marker per ogni fermata
    trainData.fermate.forEach((fermata, index) => {
        // Controllo se la fermata ha coordinate
        if (fermata.lat && fermata.lon) {
            coordinates.push([fermata.lat, fermata.lon]);

            // Creo un marker per la fermata
            let markerColor = 'blue';
            let iconClass = 'fa-circle';

            // Se è la stazione di partenza, uso un colore diverso
            if (index === 0) {
                markerColor = 'green';
                iconClass = 'fa-play';
            }
            // Se è la stazione di arrivo, uso un colore diverso
            else if (index === trainData.fermate.length - 1) {
                markerColor = 'red';
                iconClass = 'fa-stop';
            }
            // Se il treno è già passato, uso grigio
            else if (fermata.statoFermata === 'Passato') {
                markerColor = 'gray';
            }

            // Creo il marker con un'icona personalizzata
            const marker = L.circleMarker([fermata.lat, fermata.lon], {
                radius: 8,
                fillColor: markerColor,
                color: '#000',
                weight: 2,
                opacity: 1,
                fillOpacity: 0.8
            }).addTo(map);

            // Aggiungo un popup al marker
            marker.bindPopup(`
                <strong>${fermata.stazione}</strong><br>
                Orario: ${formatTime(fermata.orario)}<br>
                Stato: ${fermata.statoFermata}
            `);

            stationMarkers.push(marker);
        }
    });

    // Se ho coordinate, disegno il percorso
    if (coordinates.length > 0) {
        routePolyline = L.polyline(coordinates, {
            color: 'blue',
            weight: 3,
            opacity: 0.7,
            dashArray: '5, 5' // Linea tratteggiata
        }).addTo(map);

        // Faccio zoom per mostrare tutto il percorso
        map.fitBounds(routePolyline.getBounds());
    }

    // Aggiungo un marker rosso per la posizione attuale del treno
    if (trainData.posizioneTreno) {
        trainMarker = L.marker([trainData.posizioneTreno.lat, trainData.posizioneTreno.lon], {
            icon: L.icon({
                iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
                shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
                iconSize: [25, 41],
                iconAnchor: [12, 41],
                popupAnchor: [1, -34],
                shadowSize: [41, 41]
            })
        }).addTo(map);

        trainMarker.bindPopup(`
            <strong>Posizione attuale del treno ${trainData.numeroTreno}</strong><br>
            Velocità: ${trainData.velocita || '-'} km/h
        `);
    }
}

// Funzione per aggiungere un marker sulla mappa
function addMarker(lat, lon, title, color = 'blue') {
    const marker = L.circleMarker([lat, lon], {
        radius: 6,
        fillColor: color,
        color: '#000',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.8
    }).addTo(map);

    marker.bindPopup(title);
    return marker;
}

// Funzione per formattare il timestamp
function formatTime(timestamp) {
    if (!timestamp) return '-';
    const date = new Date(timestamp);
    return date.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
}

// Funzione per centrare la mappa su una stazione
function centerMapOnStation(lat, lon, zoom = 10) {
    if (map) {
        map.setView([lat, lon], zoom);
    }
}

// Quando il documento è caricato, inizializzo la mappa
document.addEventListener('DOMContentLoaded', function() {
    initMap();
});
