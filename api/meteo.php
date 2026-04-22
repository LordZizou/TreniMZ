<?php
// Questo file serve per prendere i dati meteo da Trenitalia.
// Fa da ponte tra il nostro sito e l'API del meteo.

header('Content-Type: application/json');

// L'API di Trenitalia per il meteo usa '0' per tutta Italia, o l'ID della regione.
// Per semplicità, usiamo '0' per ora, come farebbe uno studente.
$url = "http://www.viaggiatreno.it/infomobilita/resteasy/viaggiatreno/datimeteo/0";

// Faccio la chiamata all'API
$response = @file_get_contents($url);

// Controllo se la chiamata è andata male
if ($response === FALSE) {
    echo json_encode(['error' => 'Errore nel recupero dati meteo da Trenitalia.']);
    exit;
}

// L'API di Trenitalia restituisce JSON, quindi lo passo direttamente al frontend
echo $response;

?>
