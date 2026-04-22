<?php
// Questo file serve per vedere dove sta andando un treno, tipo la sua posizione e le fermate.
// È un altro intermediario per l'API di ViaggiaTreno.

header('Content-Type: application/json');

// Prendo i dati che mi servono dalla richiesta GET
$codiceStazionePartenza = isset($_GET['stazionePartenza']) ? $_GET['stazionePartenza'] : '';
$numeroTreno = isset($_GET['numeroTreno']) ? $_GET['numeroTreno'] : '';
$dataPartenza = isset($_GET['dataPartenza']) ? $_GET['dataPartenza'] : ''; // Questo dovrebbe essere un timestamp

// Se manca qualcosa, non posso fare la magia!
if (empty($codiceStazionePartenza) || empty($numeroTreno) || empty($dataPartenza)) {
    echo json_encode(['error' => 'Mancano dei dati per trovare il treno!']);
    exit;
}

// Costruisco l'URL per l'API di Trenitalia per l'andamento del treno
// L'API vuole il timestamp in millisecondi, quindi moltiplico per 1000
$timestampPartenza = $dataPartenza * 1000;

$url = "http://www.viaggiatreno.it/infomobilita/resteasy/viaggiatreno/andamentoTreno/{$codiceStazionePartenza}/{$numeroTreno}/{$timestampPartenza}";

// Faccio la chiamata all'API di Trenitalia
$response = @file_get_contents($url);

// Se la chiamata fallisce, dico che c'è stato un problema
if ($response === FALSE) {
    echo json_encode(['error' => 'Errore nel recupero dati del treno da Trenitalia.']);
    exit;
}

// L'API di Trenitalia restituisce JSON, quindi lo passo così com'è al frontend
echo $response;

?>
