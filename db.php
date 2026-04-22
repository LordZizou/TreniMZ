<?php

// Ciao! Questo file serve per connettersi al database. Semplice, no?

$servername = "localhost";
$username = "root"; // Di solito è root per i test
$password = ""; // Password vuota se non l'hai messa
$dbname = "binariolive";

// Provo a connettermi, spero vada tutto bene!
$conn = new mysqli($servername, $username, $password, $dbname);

// Se c'è un errore, lo dico subito!
if ($conn->connect_error) {
    die("Connessione fallita, che sfortuna!: " . $conn->connect_error);
}

// Tutto ok, connesso!

?>
