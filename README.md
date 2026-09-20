# Forma — alpha test

Prototipo navigabile di una piattaforma di formazione multi-profilo basata sulla composizione di oggetti didattici.

## Avvio

Non sono richieste dipendenze:

```bash
python3 -m http.server 4173
```

Aprire `http://localhost:4173`. I dati della demo sono salvati nel `localStorage` del browser; il comando **Ripristina demo** li riporta allo stato iniziale.

## Cosa provare

1. Cambiare profilo dal selettore in alto: la stessa persona è contemporaneamente docente, partecipante e HR.
2. Aprire **Libreria**, filtrare gli oggetti atomici e visualizzarne i riutilizzi.
3. Aprire **Compositore**, aggiungere oggetti diversi al percorso e pubblicarlo.
4. Aprire **Persone** per osservare profili multipli e assegnazioni indipendenti dal ruolo organizzativo.

La proposta di schema PostgreSQL è in [`db/schema.sql`](db/schema.sql); separa identità, profili, oggetti, composizioni e assegnazioni. La ricerca di contesto resta disponibile nel [benchmark di mercato](docs/benchmark-piattaforma-formazione.md).
