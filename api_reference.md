# API Trenitalia (ViaggiaTreno) Reference

Base URL: `http://www.viaggiatreno.it/infomobilita/resteasy/viaggiatreno/`

## Endpoints Principali

- **Autocompletamento Stazione**: `autocompletaStazione/[stringa]`
- **Cerca Stazione (JSON completo)**: `cercaStazione/[stringa]`
- **Partenze Stazione**: `partenze/[codiceStazione]/[timestamp]` (es. `S01700/Wed Apr 22 2026 12:00:00 GMT+0200`)
- **Arrivi Stazione**: `arrivi/[codiceStazione]/[timestamp]`
- **Andamento Treno**: `andamentoTreno/[codiceStazionePartenza]/[numeroTreno]/[timestampPartenza]`
- **Cerca Numero Treno Autocomplete**: `cercaNumeroTrenoTrenoAutocomplete/[numeroTreno]` (ritorna `numero - stazione|numero-codiceStazione`)
- **Meteo**: `datimeteo/0` (0 per tutta Italia)
- **News**: `news/0/[lingua]` (es. `news/0/it`)
- **Statistiche**: `statistiche/[timestamp]` (treni circolanti)
- **Traduzioni**: `language/[lingua]` (es. `language/it`)
- **Tratte Canvas (Percorso)**: `tratteCanvas/[codiceStazionePartenza]/[numeroTreno]/[timestampPartenza]`

## Note
- I codici stazione iniziano con 'S' (es. Milano Centrale: S01700).
- I timestamp sono spesso in millisecondi.
