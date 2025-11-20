function showContent(contentId) { //funzione che visualizza una sezione specifica della pagina
    document.getElementById('mainNav').style.display = 'none'; //imposta il display del menu a none per nasconderlo

    const contents = document.querySelectorAll('.content'); //seleziona tutti gli elementi con classe content
    contents.forEach(content => { //esegue un'iterazione per ogni elemento trovato
        content.classList.remove('active'); //rimuove la classe active da ogni contenuto
    });
    document.getElementById(contentId).classList.add('active'); //aggiunge la classe active alla sezione richiesta
}

function showNav() { //funzione che visualizza il menu e nasconde tutti i contenuti
    document.getElementById('mainNav').style.display = 'block'; //imposta il display del menu a block per renderlo visibile

    const contents = document.querySelectorAll('.content'); //seleziona tutti gli elementi con classe content
    contents.forEach(content => { //esegue un'iterazione per ogni elemento trovato
        content.classList.remove('active'); //rimuove la classe active da ogni contenuto
    });
}

document.addEventListener('keydown', function (e) { //aggiunge un event listener per i tasti premuti
    if (e.key === 'Escape') { //verifica se l'utente ha premuto il tasto Esc
        showNav(); //chiama la funzione per mostrare il menu
    }
});

function smoothScroll() { //funzione che esegue uno scroll animato verso la parte superiore della pagina
    window.scrollTo({ top: 0, behavior: 'smooth' }); //muove il viewport verso la cima della pagina con animazione smooth
}

const originalShowContent = showContent; //copia il riferimento della funzione showContent originale
const originalShowNav = showNav; //copia il riferimento della funzione showNav originale

showContent = function (contentId) { //crea una nuova versione della funzione che include lo scroll
    originalShowContent(contentId); //chiama la versione originale della funzione
    smoothScroll(); //esegue lo scroll verso l'alto
};

showNav = function () { //crea una nuova versione della funzione che include lo scroll
    originalShowNav(); //chiama la versione originale della funzione
    smoothScroll(); //esegue lo scroll verso l'alto
};

document.addEventListener('DOMContentLoaded', function () { //aggiunge listener per quando il DOM è completamente caricato
    document.body.style.opacity = '0'; //imposta l'opacità del body a zero per renderlo completamente trasparente
    setTimeout(() => { //utilizza un timeout per ritardare l'esecuzione del codice
        document.body.style.transition = 'opacity 0.5s ease'; //definisce una transizione di mezzo secondo con effetto ease
        document.body.style.opacity = '1'; //imposta l'opacità del body a uno per renderlo completamente visibile
    }, 100); //il timeout dura 100 millisecondi
});

document.querySelectorAll('.nav-item').forEach(item => { //cicla su tutti gli elementi con classe nav-item
    item.addEventListener('mouseenter', function () { //esegue il codice al passaggio del mouse
        this.style.transform = 'translateY(-3px) scale(1.02)'; //sposta il pulsante 3 pixel verso l'alto e lo scala al 102%
    });
    item.addEventListener('mouseleave', function () { //esegue il codice quando il mouse abbandona l'elemento
        this.style.transform = 'translateY(0) scale(1)'; //riporta il pulsante alla posizione e dimensione originale
    });
});

document.querySelectorAll('.nav-item, .back-btn').forEach(item => { //cicla su tutti i pulsanti di navigazione e back
    item.addEventListener('click', function () { //esegue il codice quando l'utente fa clic sul pulsante
        this.style.transform = 'scale(0.95)'; //rimpicciolisce il pulsante per dare feedback visivo del clic
        setTimeout(() => { //utilizza un timeout per ritardare il ripristino della trasformazione
            this.style.transform = ''; //rimuove la trasformazione facendo tornare il pulsante normale
        }, 150); //il timeout dura 150 millisecondi
    });
});

function checkMobile() { //funzione che verifica le dimensioni dello schermo e adatta la visualizzazione
    if (window.innerWidth <= 768) { //controlla se si tratta di uno schermo mobile o tablet
        document.querySelectorAll('.feature-card').forEach(card => { //seleziona e itera su ogni feature card
            card.style.fontSize = '0.9em'; //imposta il font size a 0.9em per rendere il testo più compatto
        });
    }
}

window.addEventListener('resize', checkMobile); //chiama la funzione checkMobile ogni volta che la finestra viene ridimensionata
checkMobile(); //chiama immediatamente la funzione per verificare le dimensioni iniziali dello schermo

function createSearchBox() { //funzione che genera e inserisce la barra di ricerca nella pagina
    const searchContainer = document.createElement('div'); //crea un elemento div che sarà il contenitore principale
    searchContainer.innerHTML = `
        <div style="background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(10px); border-radius: 15px; padding: 20px; margin-bottom: 20px; box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);">
            <input type="text" id="searchBox" placeholder="Search topics, content, keywords..." style="width: 100%; padding: 12px; border: 2px solid #667eea; border-radius: 8px; font-size: 1em; outline: none;">
            <div id="searchResults" style="margin-top: 10px; max-height: 400px; overflow-y: auto;"></div>
        </div>
    `; //imposta l'HTML della barra con input di ricerca e area per i risultati
    const nav = document.getElementById('mainNav'); //ottiene il riferimento al menu di navigazione
    nav.parentNode.insertBefore(searchContainer, nav); //inserisce il contenitore della ricerca prima del menu
    const searchBox = document.getElementById('searchBox'); //seleziona l'elemento input della ricerca
    const searchResults = document.getElementById('searchResults'); //seleziona l'elemento div dei risultati di ricerca

    function buildContentIndex() { //funzione che analizza e indicizza tutto il contenuto della pagina
        const contentIndex = {}; //crea un oggetto che conterrà i dati delle sezioni indicizzate
        const sectionNames = { //oggetto che lega gli ID delle sezioni ai loro nomi leggibili
            'intro': 'What is Computer Science?',
            'hardware': 'Hardware vs Software',
            'os': 'Operating Systems',
            'apps': 'Teaching Applications',
            'safety': 'Safe Browsing & Privacy',
            'security': 'Computer Security Basics',
            'cloud': 'Cloud Computing Intro',
            'skills': 'Digital Skills for Educators'
        };
        Object.keys(sectionNames).forEach(sectionId => { //cicla su ogni sezione elencata in sectionNames
            const section = document.getElementById(sectionId); //seleziona l'elemento che corrisponde all'ID della sezione
            if (section) { //esegue il codice solo se la sezione è effettivamente presente nella pagina
                const textContent = section.innerText || section.textContent; //ottiene il testo visibile della sezione
                const headings = []; //inizializza un array che conterrà tutti gli heading
                section.querySelectorAll('h2, h3, h4').forEach(h => { //cerca tutti gli heading di livello 2, 3 e 4
                    headings.push(h.innerText || h.textContent); //inserisce il testo dell'heading nell'array
                });
                const features = []; //inizializza un array che conterrà tutte le feature
                section.querySelectorAll('.feature-card h4, .tips-box h4, .warning-box h4').forEach(h => { //cerca i titoli delle feature
                    features.push(h.innerText || h.textContent); //inserisce il testo della feature nell'array
                });
                const listItems = []; //inizializza un array che conterrà tutti i list items
                section.querySelectorAll('li').forEach(li => { //cerca tutti gli elementi lista
                    listItems.push(li.innerText || li.textContent); //inserisce il testo del list item nell'array
                });
                contentIndex[sectionId] = { //crea una voce nell'indice per la sezione attuale
                    title: sectionNames[sectionId], //assegna il nome della sezione dal mapping
                    fullText: textContent.toLowerCase(), //converte il testo a minuscolo per ricerche case-insensitive
                    headings: headings.map(h => h.toLowerCase()), //converte tutti gli heading a minuscolo
                    features: features.map(f => f.toLowerCase()), //converte tutte le feature a minuscolo
                    listItems: listItems.map(li => li.toLowerCase()) //converte tutti gli item a minuscolo
                };
            }
        });
        return contentIndex; //restituisce l'oggetto contenente l'indice di tutte le sezioni
    }

    function searchContent(query) { //funzione che ricerca nel contenuto indicizzato e calcola la rilevanza
        const contentIndex = buildContentIndex(); //crea un nuovo indice ricercabile delle sezioni
        const results = []; //crea un array che conterrà i risultati trovati
        const queryLower = query.toLowerCase(); //trasforma la stringa di ricerca a lettere minuscole
        const queryWords = queryLower.split(/\s+/).filter(word => word.length > 2); //separa le parole e rimuove le parole molto corte
        Object.keys(contentIndex).forEach(sectionId => { //itera su tutte le sezioni indicizzate
            const section = contentIndex[sectionId]; //accede ai dati della sezione
            let score = 0; //contatore per il punteggio della sezione
            let matchDetails = []; //array che conterrà le informazioni dei match trovati
            if (section.title.toLowerCase().includes(queryLower)) { //verifica se il titolo contiene la ricerca
                score += 100; //assegna il peso massimo al match del titolo
                matchDetails.push(`Title: "${section.title}"`); //registra quale titolo corrisponde
            }
            section.headings.forEach(heading => { //itera su tutti gli heading della sezione
                if (heading.includes(queryLower)) { //verifica se l'heading contiene la ricerca
                    score += 50; //assegna il peso per il match dell'heading
                    matchDetails.push(`Section: "${heading}"`); //registra quale heading corrisponde
                } else { //se non c'è corrispondenza esatta
                    queryWords.forEach(word => { //itera su tutte le parole della ricerca
                        if (heading.includes(word)) { //verifica se l'heading contiene la parola
                            score += 25; //assegna un peso inferiore al match parziale
                        }
                    });
                }
            });
            section.features.forEach(feature => { //itera su tutte le feature della sezione
                if (feature.includes(queryLower)) { //verifica se la feature contiene la ricerca
                    score += 30; //assegna il peso per il match della feature
                    matchDetails.push(`Feature: "${feature}"`); //registra quale feature corrisponde
                } else { //se non c'è corrispondenza esatta
                    queryWords.forEach(word => { //itera su tutte le parole della ricerca
                        if (feature.includes(word)) { //verifica se la feature contiene la parola
                            score += 15; //assegna un peso inferiore al match parziale
                        }
                    });
                }
            });
            section.listItems.forEach(item => { //itera su tutti i list items della sezione
                if (item.includes(queryLower)) { //verifica se l'item contiene la ricerca
                    score += 20; //assegna il peso per il match dell'item
                    const preview = item.length > 60 ? item.substring(0, 60) + '...' : item; //taglia l'item se troppo lungo
                    matchDetails.push(`Content: "${preview}"`); //registra quale item corrisponde
                } else { //se non c'è corrispondenza esatta
                    queryWords.forEach(word => { //itera su tutte le parole della ricerca
                        if (item.includes(word)) { //verifica se l'item contiene la parola
                            score += 10; //assegna un peso inferiore al match parziale
                        }
                    });
                }
            });
            if (section.fullText.includes(queryLower)) { //verifica se il testo completo contiene la ricerca
                score += 5; //assegna un peso minimo per il match nel testo completo
            } else { //se non c'è corrispondenza nel testo completo
                queryWords.forEach(word => { //itera su tutte le parole della ricerca
                    const matches = (section.fullText.match(new RegExp(word, 'g')) || []).length; //utilizza regex per contare le occorrenze
                    score += matches * 2; //aggiunge i punti in base alle occorrenze
                });
            }
            if (score > 0 && matchDetails.length === 0) { //controlla se il punteggio è alto ma senza match specifici registrati
                const sentences = section.fullText.split(/[.!?]+/); //utilizza regex per separare per frasi
                sentences.forEach(sentence => { //itera su tutte le frasi
                    if (sentence.includes(queryLower) || queryWords.some(word => sentence.includes(word))) { //verifica se la frase contiene corrispondenze
                        const preview = sentence.trim(); //rimuove gli spazi all'inizio e alla fine
                        if (preview.length > 10) { //verifica che la frase non sia vuota o troppo corta
                            matchDetails.push(`Context: "${preview.length > 80 ? preview.substring(0, 80) + '...' : preview}"`); //registra il contesto con anteprima
                        }
                    }
                });
            }
            if (score > 0) { //controlla se la sezione ha un qualche grado di rilevanza
                results.push({ //crea un oggetto risultato
                    sectionId, //identificatore della sezione
                    title: section.title, //nome della sezione
                    score, //numero di punti attribuiti
                    matches: matchDetails.slice(0, 3) //limita a 3 match per ogni risultato
                });
            }
        });
        return results.sort((a, b) => b.score - a.score); //restituisce i risultati ordinati per rilevanza
    }

    let searchTimeout; //variabile per memorizzare il timeout della ricerca
    searchBox.addEventListener('input', function () { //esegue il codice ad ogni carattere digitato
        const query = this.value.trim(); //prende il testo e lo pulisce
        clearTimeout(searchTimeout); //annulla il timeout precedente per evitare ricerche multiple
        searchTimeout = setTimeout(() => { //attende 300ms prima di eseguire la ricerca
            searchResults.innerHTML = ''; //cancella il contenuto dei risultati
            if (query.length > 2) { //controlla che l'input sia abbastanza lungo
                const results = searchContent(query); //richiama la funzione di ricerca
                if (results.length > 0) { //verifica che ci siano risultati da mostrare
                    searchResults.innerHTML = `<p style="margin: 10px 0; font-weight: bold; color: #667eea;">Found ${results.length} result${results.length > 1 ? 's' : ''}:</p>`; //mostra il numero dei risultati
                    results.slice(0, 8).forEach(result => { //itera sui risultati da mostrare
                        const resultDiv = document.createElement('div'); //crea il contenitore del risultato
                        resultDiv.style.cssText = `
                            background: #f8f9fa; 
                            margin: 8px 0; 
                            border-radius: 8px; 
                            border-left: 4px solid #667eea;
                            padding: 12px;
                            cursor: pointer;
                            transition: all 0.2s ease;
                        `;
                        let matchesHtml = ''; //inizializza una stringa vuota per l'HTML dei match
                        if (result.matches.length > 0) { //verifica che ci siano match registrati
                            matchesHtml = result.matches.map(match => //itera su ogni match
                                `<div style="font-size: 0.85em; color: #6c757d; margin-top: 4px; font-style: italic;">• ${match}</div>` //crea un elemento per ogni match
                            ).join(''); //unisce tutti gli elementi HTML
                        }
                        resultDiv.innerHTML = `
                            <div style="font-weight: bold; color: #667eea; margin-bottom: 4px;">${result.title}</div>
                            <div style="font-size: 0.9em; color: #495057;">Relevance: ${result.score} points</div>
                            ${matchesHtml}
                        `;
                        resultDiv.addEventListener('mouseenter', function() { //esegue il codice al passaggio del mouse
                            this.style.backgroundColor = '#e3f2fd'; //imposta un colore di sfondo più scuro
                            this.style.transform = 'translateX(5px)'; //trasla il risultato di 5 pixel a destra
                        });
                        resultDiv.addEventListener('mouseleave', function() { //esegue il codice quando il mouse abbandona
                            this.style.backgroundColor = '#f8f9fa'; //imposta il colore di sfondo originale
                            this.style.transform = 'translateX(0)'; //riporta il risultato alla posizione originale
                        });
                        resultDiv.addEventListener('click', function() { //esegue il codice quando l'utente clicca
                            showContent(result.sectionId); //chiama la funzione per visualizzare la sezione
                            searchBox.value = ''; //cancella il testo nell'input
                            searchResults.innerHTML = ''; //cancella i risultati visualizzati
                        });
                        searchResults.appendChild(resultDiv); //inserisce il risultato nel DOM
                    });
                    if (results.length > 8) { //verifica se ci sono risultati nascosti
                        const moreResults = document.createElement('div'); //crea un elemento div
                        moreResults.innerHTML = `<p style="text-align: center; color: #6c757d; font-style: italic; margin: 10px 0;">... and ${results.length - 8} more results</p>`; //mostra il numero di risultati extra
                        searchResults.appendChild(moreResults); //inserisce l'elemento nel DOM
                    }
                } else { //se non sono stati trovati risultati
                    searchResults.innerHTML = `
                        <div style="padding: 20px; text-align: center; color: #6c757d;">
                            <div style="font-size: 2em; margin-bottom: 10px;">🔍</div>
                            <p>No results found for "${query}"</p>
                            <p style="font-size: 0.9em; margin-top: 10px;">Try different keywords or check spelling</p>
                        </div>
                    `;
                }
            }
        }, 300); //il timeout dura 300 millisecondi
    });
    document.addEventListener('click', function(e) { //aggiunge listener per il clic su tutta la pagina
        if (!searchContainer.contains(e.target)) { //verifica che il clic sia esterno al contenitore
            if (searchBox.value === '') { //se non c'è testo nell'input
                searchResults.innerHTML = ''; //cancella i risultati visualizzati
            }
        }
    });
    document.addEventListener('keydown', function(e) { //aggiunge listener per la pressione dei tasti
        if ((e.ctrlKey || e.metaKey) && e.key === 'f') { //verifica se è stata premuta la scorciatoia
            e.preventDefault(); //blocca l'azione di ricerca del browser
            searchBox.focus(); //attiva l'input di ricerca
        }
        if (e.key === 'Escape' && document.activeElement === searchBox) { //verifica se Escape è stato premuto nell'input
            searchBox.blur(); //disattiva l'input di ricerca
            searchResults.innerHTML = ''; //cancella i risultati visualizzati
        }
    });
}

document.addEventListener('DOMContentLoaded', function () { //aggiunge listener per quando il DOM è completamente caricato
    setTimeout(createSearchBox, 500); //ritarda la creazione della barra per evitare conflitti di caricamento
});