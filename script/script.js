// Il programma dovrà chiedere all'utente il numero di chilometri che vuole percorrere e l'età del passeggero.
//Sulla base di queste informazioni dovrà calcolare il prezzo totale del viaggio.

//form html per chiedere i dati all'utente.


//VARIABILI
const nomeCompleto = document.querySelector('#nome-completo'); //variabile per il nome completo del passeggero.    
const kmInseriti = document.querySelector('#km-inseriti'); //variabile per i km da percorrere inseriti dall'utente.    
const fasciaEta = document.querySelector('#fascia-eta');//variabile per la fascia d'età del passeggero.
const form = document.querySelector('#prenotazioneForm'); //variabile per il bottone di calcolo del prezzo del biglietto.

const bigliettoSection = document.querySelector('#bigliettoSection');
const ticketNome = document.querySelector('#ticketNome');
const ticketKm = document.querySelector('#ticketKm');
const ticketFascia = document.querySelector('#ticketFascia');
const ticketOfferta = document.querySelector('#ticketOfferta');
const ticketCosto = document.querySelector('#ticketCosto');

//FUNZIONI

//Funzione per il calcolo del costo del biglietto
function trainTicketCost(km, age) {
    const prezzoAlKm = 0.21; //prezzo al km.
    const scontoJunior = 0.80; //sconto minori 18 anni
    const scontoSenior = 0.60; //sconto maggiori di 65 anni
    const prezzoBaseBiglietto = km * prezzoAlKm; //prezzo base del biglietto senza sconti.
    let prezzoFinale;
    let offerta = 'Nessuno sconto'; //offerta di default se non si rientra nelle categorie di sconto.

    if (age === 'junior18') {
        prezzoFinale = prezzoBaseBiglietto * scontoJunior;
        offerta = 'Sconto Junior (20%)';
    } else if (age === 'senior65') {
        prezzoFinale = prezzoBaseBiglietto * scontoSenior;
        offerta = 'Sconto Senior (40%)';
    } else {
        prezzoFinale = prezzoBaseBiglietto;
        offerta = 'Nessuno sconto';
    }

    return {
        prezzo: parseFloat(prezzoFinale.toFixed(2)),
        offerta: offerta
    };
}


//Funzione per la prenotazione del biglietto, con validazione dei dati inseriti dall'utente e stampa in console dei dati inseriti.
function trainTicketReservation(event) {
    event.preventDefault();

    const nomeCompletoValue = nomeCompleto.value;
    const kmValue = parseFloat(kmInseriti.value.trim());
    const ageValue = fasciaEta.value;
    const result = trainTicketCost(kmValue, ageValue);

    //validazione
    if (isNaN(kmValue)) { //controllo se il valore inserito per i km è un numero.
        alert('Devi inserire un numero');
        return;
    }
    if (kmValue <= 0) { //controllo se il numero di km inserito è positivo.
        alert('Devi inserire un numero valido');
        return;
    }
    if (ageValue === "disable selected") { //controllo se è stata selezionata una fascia d'età. 
        alert("Seleziona una fascia d'età");
        return;
    }

    //stampo in console tutti i dati inseriti dall'utente.
    console.log(`Nome completo: ${nomeCompletoValue}`);
    console.log(`Km da percorrere: ${kmValue}`);
    console.log(`Fascia d'età: ${ageValue}`);

    // riempi campi biglietto
    ticketNome.textContent = nomeCompletoValue;
    ticketKm.textContent = `${kmValue} km`;
    ticketFascia.textContent = (ageValue === 'junior18' ? 'Minore di 18 anni' : ageValue === 'senior65' ? 'Sopra i 65 anni' : 'tra i 18 e i 65 anni');
    ticketCosto.textContent = `${result.prezzo} €`;
    ticketOfferta.textContent = result.offerta;
    bigliettoSection.classList.remove('d-none');//

}

//collego la funzione all'evento
form.addEventListener('submit', trainTicketReservation);

