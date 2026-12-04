// Percorso delle immagini: '' = nella stessa cartella dei file; 'images/' = dentro la cartella images
const IMG_DIR = '';

// Domande
const QUESTIONS = [
 "Ha la barba/baffi",
 "Porta gli occhiali",
 "Ha gli occhi chiusi",
 "Ha meno di 50 anni",
 "Nessuno ha mai capito che lavoro faccia",
 "Ha i capelli in qualche modo appariscenti",
 "Potrebbe benissimo essere un serial killer",
 "Appartiene al regno animale",
 "Ha avuto una relazione sentimentale con qualcuno degli altri personaggi",
 "Indossa la camicia",
 "Può vantare dei fasti storici",
 "Ha un accessorio",
 "Ha i capelli lunghi",
 "Sta sorridendo",
 "E' vestit* con una certa eleganza",
 "E' sanculott*/sanculott* ad honorem",
 "E' benvolut* dai Sanculott*",
 "Non abbassa lo sguardo e guarda dritto in camera",
 "Ha figliato",
 "Vive/ha vissuto all'estero"
];

// Personaggi nell'ordine del foglio Excel. img = file della tessera, a = risposte (true = Vero)
const CH = [
 {"n": "Sanculott* a caso", "img": "20.jpg", "a": [false, false, false, false, false, true, false, false, false, true, true, true, true, false, false, true, true, false, false, true]},
 {"n": "Caterini", "img": "07.jpg", "a": [false, false, false, true, false, false, false, false, false, false, false, false, true, true, true, true, true, true, false, false]},
 {"n": "Putnam", "img": "14.jpg", "a": [false, false, false, true, false, false, true, false, false, false, false, false, false, false, false, false, false, false, false, false]},
 {"n": "Assunta", "img": "23.jpg", "a": [false, false, false, false, false, false, false, false, false, false, true, true, true, false, true, false, false, false, true, false]},
 {"n": "Spoken", "img": "06.jpg", "a": [true, false, false, false, false, false, false, false, false, true, false, false, false, false, false, true, true, true, false, false]},
 {"n": "Anidi", "img": "02.jpg", "a": [false, false, false, true, false, false, false, false, true, false, false, false, true, true, true, true, true, true, false, true]},
 {"n": "JLo", "img": "13.jpg", "a": [false, true, false, false, true, true, true, false, false, false, true, true, false, true, false, false, false, true, false, false]},
 {"n": "Surcio", "img": "16.jpg", "a": [false, false, true, true, true, false, false, true, false, false, false, false, true, false, true, false, false, false, false, false]},
 {"n": "Animella Judoboy", "img": "22.jpg", "a": [true, false, false, false, false, true, false, false, false, false, false, false, true, false, false, false, true, true, true, false]},
 {"n": "Amenta", "img": "04.jpg", "a": [false, false, false, true, false, true, false, false, false, false, true, true, true, false, true, true, true, true, true, false]},
 {"n": "P. Armenio", "img": "15.jpg", "a": [false, false, false, false, true, false, true, true, false, false, false, false, false, true, false, false, false, true, false, false]},
 {"n": "La Abuela", "img": "09.jpg", "a": [false, true, false, false, false, false, false, false, true, false, false, true, false, true, false, true, true, true, true, true]},
 {"n": "La Damber", "img": "01.jpg", "a": [false, true, true, true, true, false, false, false, false, false, false, false, false, true, false, true, true, false, false, true]},
 {"n": "Perdichizzi", "img": "21.jpg", "a": [true, false, true, false, true, false, true, false, false, false, false, false, false, false, false, false, false, false, false, false]},
 {"n": "Papà Alberto", "img": "11.jpg", "a": [true, true, false, true, false, false, false, false, true, false, false, false, false, false, false, true, true, true, true, false]},
 {"n": "Nilde", "img": "27.jpg", "a": [false, false, false, true, false, false, false, false, false, false, true, true, false, false, true, false, true, false, false, false]},
 {"n": "Claudia", "img": "19.jpg", "a": [false, false, true, true, false, false, false, false, false, false, false, false, true, true, true, true, true, false, false, true]},
 {"n": "Sogliola", "img": "10.jpg", "a": [false, false, false, false, false, false, false, true, true, true, false, false, false, false, true, false, false, true, true, false]},
 {"n": "Lucy G", "img": "05.jpg", "a": [false, false, false, false, false, false, false, false, false, false, false, false, true, false, true, false, false, true, true, true]},
 {"n": "Sferrazza", "img": "08.jpg", "a": [true, true, false, true, false, false, false, false, false, false, false, false, false, true, false, true, true, true, false, true]},
 {"n": "M. Sapone", "img": "12.jpg", "a": [false, true, false, true, false, false, false, false, true, false, false, false, true, true, true, false, true, true, true, false]},
 {"n": "VB", "img": "17.jpg", "a": [true, false, false, true, false, false, false, false, true, true, false, true, false, false, true, false, false, false, false, false]},
 {"n": "Eddy", "img": "18.jpg", "a": [true, false, false, true, true, true, true, true, false, false, false, false, true, false, false, false, false, false, false, false]},
 {"n": "Cutrino", "img": "03.jpg", "a": [true, true, false, false, true, false, true, false, true, false, false, false, false, false, false, false, false, true, false, false]},
 {"n": "Coccinella", "img": "25.jpg", "a": [true, true, false, false, false, false, false, true, false, true, false, false, false, false, true, false, false, true, true, true]},
 {"n": "Lorenza", "img": "24.jpg", "a": [false, false, false, true, false, false, false, false, false, false, false, false, true, false, true, false, true, true, false, false]},
 {"n": "nILDE", "img": "28.jpg", "a": [false, false, false, false, true, false, false, false, false, false, false, false, true, true, false, false, false, true, false, true]},
 {"n": "Schillaci", "img": "26.jpg", "a": [true, false, false, false, true, false, false, false, true, true, false, false, false, false, false, false, false, true, false, false]}
];
