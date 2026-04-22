<?php
// Questo file serve per prendere le statistiche dei treni circolanti.

header('Content-Type: application/json');

// L'API di Trenitalia per le statistiche usa un timestamp
// Per uno studente, usiamo l'ora attuale
$timestamp = time() * 1000; // Millisecondi

$url = "http://www.viaggiatreno.it/infomobilita/resteasy/viaggiatreno/statistiche/{$timestamp}";

// Faccio la chiamata all'API
$response = @file_get_contents($url);

// Controllo se la chiamata è andata male
if ($response === FALSE) {
    echo json_encode(['error' => 'Errore nel recupero dati statistiche da Trenitalia.']);
    exit;
}

// L'API di Trenitalia restituisce JSON, quindi lo passo direttamente al frontend
echo $response;

?>
