# Computer Basics for Educators and Students

Un sito web educativo progettato per insegnanti e studenti, che fornisce una guida pratica ai concetti fondamentali dell'informatica e alle competenze digitali essenziali per il 21° secolo.

## 📋 Contenuti

Il sito è organizzato in 8 sezioni tematiche:

1. **What is Computer Science?** - Storia e definizione dell'informatica
2. **Hardware vs Software** - Differenze e componenti principali
3. **Operating Systems** - Confronto tra Windows, macOS e Linux
4. **Teaching Applications** - Strumenti utili per l'insegnamento (Office, Videoconferenze, ecc.)
5. **Safe Browsing & Privacy** - Pratiche sicure di navigazione e gestione della privacy
6. **Computer Security Basics** - Protezione da phishing, password sicure, backup
7. **Cloud Computing Intro** - Introduzione ai servizi cloud (SaaS, PaaS, IaaS)
8. **Digital Skills for Educators** - Competenze digitali essenziali per i docenti

## 🛠️ Tecnologie Utilizzate

- **HTML5**
- **CSS3**
- **JavaScript**

## 🎯 Funzionalità Principali

### Sistema di Ricerca Intelligente
- Barra di ricerca con autocompletamento
- **Algoritmo di rilevanza avanzato**:
  - Punteggio 100 per match nel titolo della sezione
  - Punteggio 50 per match negli heading
  - Punteggio 30 per match nelle feature
  - Punteggio 20 per match nei contenuti
  - Matching parziale per parole individuali

- Scorciatoie da tastiera:
  - `Ctrl+F`: Attiva la ricerca
  - `Esc`: Chiude la ricerca

### Design Responsivo
- Adattamento automatico del font per schermi ≤768px
- Layout fluido
- Supporto completo per touch e mouse

### Effetti Visivi
- Fade-in di apertura della pagina
- Animazioni hover sui pulsanti di navigazione
- Feedback visivo al clic
- Hover effects sui risultati di ricerca

## 📁 Struttura dei File

```
Site/
├── index.html         # File HTML principale
├── JS/
│   └── JavaScript.js  # Logica interattiva e ricerca
├── Style/
│   ├── style.css      # Style e layout
│   └── Images/        # Immagini e icone
└── README.md          # Questo file
```

## 🚀 Come Utilizzare

### Ricerca di Contenuti
1. Digitare parole chiave nella barra di ricerca
2. I risultati vengono visualizzati in tempo reale (dopo 3 caratteri)
3. Cliccare su un risultato per navigare direttamente alla sezione
4. La ricerca si pulisce automaticamente

## 💡 Funzioni JavaScript Principali

### `showContent(contentId)`
Visualizza una sezione specifica e nasconde il menu principale.

### `showNav()`
Mostra il menu di navigazione principale.

### `smoothScroll()`
Esegue uno scroll animato verso la cima della pagina.

### `checkMobile()`
Verifica le dimensioni dello schermo e adatta il font per dispositivi mobile.

### `createSearchBox()`
Genera e inserisce la barra di ricerca con tutte le sue funzionalità:
- **`buildContentIndex()`** - Indicizza il contenuto delle 8 sezioni
- **`searchContent(query)`** - Esegue la ricerca con algoritmo di rilevanza

## 👥 Autori

- **Bedin Marco** - [Instagram](https://instagram.com/_bedin.marco_)
- **Dalla Santa Manuel** - [Instagram](https://instagram.com/manuel_d_s_80s)