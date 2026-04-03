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
function trainTicketCost(km, age) {
    const prezzoAlKm = 0.21; //prezzo al km.
    const scontoJunior = 0.80; //sconto minori 18 anni
    const scontoSenior = 0.60; //sconto maggiori di 65 anni
    const prezzoBaseBiglietto = km * prezzoAlKm; //prezzo base del biglietto senza sconti.

    if (age === 'junior18') { //se la fascia d'età è minore di 18 anni, applico lo sconto junior.
        let prezzoFinaleBiglietto = (prezzoBaseBiglietto * scontoJunior);
        console.log(`${prezzoFinaleBiglietto.toFixed(2)}€ - Junior`);
    } else if (age === 'senior65') { //se la fascia d'età è maggiore di 65 anni, applico lo sconto senior. 
        let prezzoFinaleBiglietto = (prezzoBaseBiglietto * scontoSenior);
        console.log(`${prezzoFinaleBiglietto.toFixed(2)}€ - Senior`);
    } else { //se la fascia d'età è tra 18 e 65 anni, non applico sconti.
        let prezzoFinaleBiglietto = prezzoBaseBiglietto;
        console.log(`${prezzoFinaleBiglietto.toFixed(2)}€ - Base`);
    }
}



function trainTicketReservation(event) {
    event.preventDefault();

    const nomeCompletoValue = nomeCompleto.value;
    const kmValue = parseFloat(kmInseriti.value.trim());
    const ageValue = fasciaEta.value;
   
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

    //calcolo
    trainTicketCost(kmValue, ageValue);
    
    //stampo in console tutti i dati inseriti dall'utente.
    console.log(`Nome completo: ${nomeCompletoValue}`);
    console.log(`Km da percorrere: ${kmValue}`);
    console.log(`Fascia d'età: ${ageValue}`);

}

//collego la funzione all'evento
formSection.addEventListener('submit', trainTicketReservation);

