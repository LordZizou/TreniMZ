<?php
// Questo file serve per prendere gli arrivi e le partenze di una stazione.
// Fa da ponte tra il nostro sito e l'API di ViaggiaTreno.

header('Content-Type: application/json');

// Prendo il codice della stazione e il tipo (arrivi/partenze) dalla richiesta
$codiceStazione = isset($_GET['stazione']) ? $_GET['stazione'] : '';
$tipo = isset($_GET['tipo']) ? $_GET['tipo'] : 'partenze'; // Di default mostro le partenze

// Se non ho il codice stazione, non posso fare niente
if (empty($codiceStazione)) {
    echo json_encode(['error' => 'Manca il codice della stazione!']);
    exit;
}

// Costruisco l'URL per l'API di Trenitalia.
// L'API vuole un timestamp, quindi lo creo per ora (oggi).
// Per uno studente, un semplice time() va bene, non serve precisione sui millisecondi per ora.
$timestamp = time() * 1000; // L'API di Trenitalia a volte vuole i millisecondi

$url = "http://www.viaggiatreno.it/infomobilita/resteasy/viaggiatreno/{$tipo}/{$codiceStazione}/{$timestamp}";

// Faccio la chiamata all'API
$response = @file_get_contents($url);

// Controllo se la chiamata è andata male
if ($response === FALSE) {
    echo json_encode(['error' => 'Errore nel recupero dati da Trenitalia.']);
    exit;
}

// L'API di Trenitalia restituisce JSON, quindi lo passo direttamente al frontend
echo $response;

?>
