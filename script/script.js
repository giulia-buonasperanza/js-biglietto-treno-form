// Il programma dovrà chiedere all'utente il numero di chilometri che vuole percorrere e l'età del passeggero.
//Sulla base di queste informazioni dovrà calcolare il prezzo totale del viaggio.

//form html per chiedere i dati all'utente.


//VARIABILI

const prezzoAlKm = 0.21; //prezzo al km.
const scontoJunior = 0.80; //sconto minori 18 anni
const scontoSenior = 0.60; //sconto maggiori di 65 anni


const nomeCompleto = document.querySelector('#nome-completo'); //variabile per il nome completo del passeggero.    
const kmInseriti = document.querySelector('#km-inseriti'); //variabile per i km da percorrere inseriti dall'utente.    
const fasciaEta = document.querySelector('#fascia-eta');//variabile per la fascia d'età del passeggero.
const formSection = document.querySelector('#form-section'); //variabile per il bottone di calcolo del prezzo del biglietto.


//FUNZIONI

//Funzione per il calcolo del costo del biglietto
function trainTicketCost(event) {
    event.preventDefault();

    const nomeCompletoValue = nomeCompleto.value;
    const kmValue = parseFloat(kmInseriti.value.trim());
    const ageValue = fasciaEta.value;
    const prezzoBaseBiglietto = kmValue * prezzoAlKm; //prezzo base del biglietto senza sconti.

    //validazione
    if (isNaN(kmValue)) {
        alert('Devi inserire un numero');
        return;
    }
    if (kmValue <= 0) {
        alert('Devi inserire un numero valido');
        return;
    }
    if (ageValue === "disable selected") {
        alert("Seleziona una fascia d'età");
        return;
    }

    //calcolo

    if (ageValue === 'junior18') {
        let prezzoFinaleBiglietto = (prezzoBaseBiglietto * scontoJunior);
        console.log(`${prezzoFinaleBiglietto.toFixed(2)}€ - Junior`);
    } else if (ageValue === 'senior65') {
        let prezzoFinaleBiglietto = (prezzoBaseBiglietto * scontoSenior);
        console.log(`${prezzoFinaleBiglietto.toFixed(2)}€ - Senior`);
    } else {
        let prezzoFinaleBiglietto = prezzoBaseBiglietto;
        console.log(`${prezzoFinaleBiglietto.toFixed(2)}€ - Base`);
    }

//stampo in console tutti i dati inseriti dall'utente.
console.log(`Nome completo: ${nomeCompletoValue}`); 
console.log(`Km da percorrere: ${kmValue}`);
console.log(`Fascia d'età: ${ageValue}`);

}

//collego la funzione all'evento
formSection.addEventListener('submit', trainTicketCost);

