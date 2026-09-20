# Piano alpha test

## Obiettivi

L'alpha verifica due ipotesi centrali:

1. una persona comprende e usa profili multipli senza dover cambiare account;
2. una micro-pillola o lezione viene percepita come oggetto autonomo, riusabile in più composizioni senza duplicazione.

## Scenari moderati

### A. Cambio di profilo

Chiedere a Laura di entrare come HR, controllare la libreria, passare a docente e infine individuare ciò che deve completare come partecipante. Osservare se comprende che identità, cronologia e dati restano unici.

**Successo:** 4 partecipanti su 5 completano il cambio senza assistenza e sanno spiegare la differenza fra profilo e account.

### B. Composizione e riuso

Chiedere di creare un percorso “Onboarding manager”, aggiungere una micro-pillola, una lezione e una sessione live, poi rimuovere un elemento. Chiedere dove modificherebbero la pillola originale.

**Successo:** 4 partecipanti su 5 compongono la sequenza e riconoscono la Libreria come fonte unica.

### C. Assegnazione senza gerarchia

Chiedere a un HR di assegnare il percorso al dipartimento Product pur non essendone responsabile. Verificare che il modello “permesso esplicito” risulti naturale e auditabile.

**Successo:** l'utente individua l'azione e sa identificare autore, destinatario e versione assegnata.

## Vincoli noti dell'alpha

- persistenza solo locale nel browser;
- autenticazione, API, upload SCORM e report sono simulati;
- drag-and-drop rappresentato tramite controlli aggiungi/rimuovi accessibili;
- nessuna modifica collaborativa o gestione dei conflitti;
- il database SQL è una proposta eseguibile da integrare con un backend, non è collegato alla UI statica.

## Decisioni da raccogliere

- terminologia più comprensibile tra profilo, ruolo e modalità;
- confine tra oggetto didattico e contenitore;
- comportamento desiderato quando un oggetto riusato cambia versione;
- autorizzazioni necessarie per assegnare a persone, gruppi o dipartimenti;
- informazioni indispensabili nelle card della libreria e nel compositore.
