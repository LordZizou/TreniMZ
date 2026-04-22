<?php
// Questo file serve per prendere le notizie da Trenitalia.
// È un proxy per l'API delle news.

header('Content-Type: application/json');

// Prendo la lingua dalla richiesta, di default italiano
$lingua = isset($_GET['lang']) ? $_GET['lang'] : 'it';

// Costruisco l'URL per l'API delle news di Trenitalia
// 0 significa per tutta Italia, come specificato nella documentazione
$url = "http://www.viaggiatreno.it/infomobilita/resteasy/viaggiatreno/news/0/{$lingua}";

// Faccio la chiamata all'API
$response = @file_get_contents($url);

// Controllo se la chiamata è andata male
if ($response === FALSE) {
    echo json_encode(['error' => 'Errore nel recupero delle news da Trenitalia.']);
    exit;
}

// L'API di Trenitalia restituisce JSON, quindi lo passo direttamente al frontend
echo $response;

?>
