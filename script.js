let bowling = {

    listaGiocatori : [

        {   nomeGiocatore : 'Livio',
            punteggio : []
        },

        {
            nomeGiocatore : 'Piero',
            punteggio : []
        }



    ],

    // Aggiunge punteggio casuale per ogni giocatore GIA presente nella definizone iniziale dell'oggetto bowling
    aggiungiPunteggioCasuale : function () {

        this.listaGiocatori.forEach((giocatore)=> {

            if (giocatore.punteggio.length == 0) {

                for (let j = 1; j <= 10; j++){
                    giocatore.punteggio.push(Math.floor(Math.random() * (10 - 1 +1) + 1));
                }             

            }

        })

    },

    trovaPunteggioFinale : function (nomeDelGiocatore) {
        
        let giocatoreTrovato = this.listaGiocatori.find((giocatore)=> giocatore.nomeGiocatore == nomeDelGiocatore );

        let punteggioFinale;

        if (giocatoreTrovato) {
            punteggioFinale = giocatoreTrovato.punteggio.reduce((punti,n) => punti + n, 0);
            
        } else {
            console.log('Giocatore non trovato');
            punteggioFinale = 0;
        }

        return punteggioFinale;

    },

    aggiungiNuovoGiocatore : function (nomeNuovoGiocatore) {

        if (nomeNuovoGiocatore != '') {
            
            this.listaGiocatori.push({
            nomeGiocatore: nomeNuovoGiocatore,
            punteggio : []

            });

            this.aggiungiPunteggioCasuale();

        }
        
    },

    ordinaArrayInModoDecrescente : function () {
        
        this.listaGiocatori.forEach((giocatore) => {
            giocatore.punteggio.sort((a,b)=> b-a);
        });
    },

    determinaVincitore : function () {

        let nomeVincitore = '';
        let punteggioVincente = 0;
        let punteggioMomentaneoGiocatore = 0;

        this.listaGiocatori.forEach((giocatore)=>{

            punteggioMomentaneoGiocatore = this.trovaPunteggioFinale(giocatore.nomeGiocatore);
            //console.log(punteggioMomentaneoGiocatore);
            if (punteggioMomentaneoGiocatore > punteggioVincente) {
                punteggioVincente = punteggioMomentaneoGiocatore;
                nomeVincitore = giocatore.nomeGiocatore;
            }

        })

        console.log(`Il vincitore è ${nomeVincitore} con un totale di ${punteggioVincente} punti`);

    }


};

bowling.aggiungiPunteggioCasuale();


let punteggioLivio = bowling.trovaPunteggioFinale('Livio');
console.log(bowling.listaGiocatori);
console.log(punteggioLivio);
console.log('-----------------------');
bowling.aggiungiNuovoGiocatore('Antonio');
bowling.ordinaArrayInModoDecrescente();
console.log(bowling.listaGiocatori);
console.log('-----------------------');
bowling.determinaVincitore();