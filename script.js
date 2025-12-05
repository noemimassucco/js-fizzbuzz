// Consegna
// Scrivi un programma che stampi i numeri da 1 a 100,

let index = 1;

for(index = 1; index <= 100; index++) {
 

// ma per i multipli di 3 stampi “Fizz” al posto del numero e per i multipli di 5 stampi Buzz.

if (index % 3 === 0 && index % 5 === 0) {
     console.log("FizzBuzz");
}
else if (index % 3 === 0) { 
    console.log("Fizz");
}
else if (index % 5 === 0 ){
 console.log("Buzz");
}
else  console.log(index);{
}
}

// Per i numeri che sono sia multipli di 3 che di 5 stampi FizzBuzz.
// **Prima di partire a scrivere codice poniamoci qualche domanda:**
// Come faccio a sapere se un numero è divisibile per?
// Per il numero 3 o capisco se la somma delle sue cifre è un multiplo , mentre per il numero 5, lo capisco se l'ultima cifra termina con 0 o con 5.

// Abbiamo visto qualcosa di particolare che possiamo usare?
// Si, il ciclo for

// **Consigli del giorno:**
// 1. scriviamo sempre prima dei commenti in italiano per capire cosa vogliamo fare
// 2. proviamo ad immaginare le operazioni che vogliamo far svolgere al nostro programma così come lo faremmo "a mano"

