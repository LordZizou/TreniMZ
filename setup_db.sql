CREATE DATABASE IF NOT EXISTS binariolive;
USE binariolive;

-- Tabella per contatore visite o statistiche semplici
CREATE TABLE IF NOT EXISTS statistiche (
    id INT AUTO_INCREMENT PRIMARY KEY,
    azione VARCHAR(255),
    valore VARCHAR(255),
    data_ora TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
