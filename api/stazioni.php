<?php
// Ciao! Questo file serve per cercare le stazioni usando l'API di Trenitalia.
// È un po' un intermediario tra il nostro sito e Trenitalia.

header('Content-Type: application/json');

// Prendo la stringa di ricerca che mi arriva dal frontend
$query = isset($_GET['q']) ? urlencode($_GET['q']) : '';

// Se non c'è niente da cercare, non faccio niente
if (empty($query)) {
    echo json_encode([]);
    exit;
}

// Costruisco l'URL per l'API di Trenitalia
// Uso autocompletaStazione perché è quello che serve per la ricerca mentre l'utente digita
$url = "http://www.viaggiatreno.it/infomobilita/resteasy/viaggiatreno/autocompletaStazione/" . $query;

// Faccio la chiamata all'API di Trenitalia
// Uso file_get_contents perché è semplice e funziona per questo scopo
$response = @file_get_contents($url);

// Se la chiamata fallisce (es. server Trenitalia non risponde), ritorno un errore o un array vuoto
if ($response === FALSE) {
    // Potrei loggare l'errore qui, ma per uno studente... non ci penserebbe!
    echo json_encode([]);
    exit;
}

// L'API di Trenitalia restituisce una stringa con le stazioni separate da '|'
// Devo trasformarla in un array di oggetti JSON per il frontend
$lines = explode("\n", $response);
$stations = [];
foreach ($lines as $line) {
    if (trim($line) === '') continue;
    // Ogni riga è tipo "Nome Stazione|CodiceStazione"
    list($name, $code) = explode("|", $line);
    $stations[] = [
        'name' => trim($name),
        'code' => trim($code)
    ];
}

// Ritorno il risultato in formato JSON
echo json_encode($stations);

?>
