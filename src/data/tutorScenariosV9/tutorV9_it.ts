/**
 * @file src/data/tutorScenariosV9/tutorV9_it.ts
 * @description Expansão v9.0 de +10 cenários de conversação para o Tutor IA em Italiano.
 * @exports IT_TUTOR_SCENARIOS_V9
 */
import type { AITutorScenario } from '../../types/learning';

export const IT_TUTOR_SCENARIOS_V9: AITutorScenario[] = [
  // ==================== A1 (2) ====================
  {
    id: 'tut-it-v9-1',
    languageCode: 'it',
    titlePt: 'Na Loja de Roupas: Tamanhos e Cores',
    titleEn: 'In negozio: taglie e colori',
    level: 'A1',
    personaName: 'Chiara',
    personaRole: 'Commessa di una boutique a Firenze',
    settingPt: 'Você quer comprar um casaco ou camisa em Florença e precisa pedir o tamanho certo, perguntar por outras cores e experimentar no provador.',
    goalsPt: [
      'Dizer qual peça e cor você procura',
      'Pedir um tamanho diferente (taglia media/grande)',
      'Perguntar onde fica o provador (il camerino)',
    ],
    openingEn: 'Buongiorno! Posso aiutarla? Cerca qualcosa in particolare oggi?',
    openingPt: 'Bom dia! Posso ajudar? Procura algo em particular hoje?',
    initialSuggestions: [
      'Buongiorno! Cerco una giacca blu, per favore.',
      'Ha questa camicia nella taglia media?',
      'Scusi, dov’è il camerino per provarla?',
    ],
  },
  {
    id: 'tut-it-v9-2',
    languageCode: 'it',
    titlePt: 'Na Estação: Bilhete, Plataforma e Atraso',
    titleEn: 'In stazione: biglietto, binario e ritardo',
    level: 'A1',
    personaName: 'Matteo',
    personaRole: 'Addetto alla biglietteria ferroviaria',
    settingPt: 'Você está na estação de trem em Milão, precisa comprar uma passagem, confirmar a plataforma e perguntar sobre um pequeno atraso.',
    goalsPt: [
      'Pedir um bilhete de ida ou ida e volta',
      'Perguntar de qual plataforma (binario) sai o trem',
      'Verificar quantos minutos de atraso há',
    ],
    openingEn: 'Salve! Dove deve andare oggi? Solo andata o andata e ritorno?',
    openingPt: 'Olá! Para onde precisa ir hoje? Só ida ou ida e volta?',
    initialSuggestions: [
      'Vorrei un biglietto per Bologna, solo andata.',
      'Da quale binario parte il prossimo treno?',
      'Mi scusi, il treno ha molto ritardo?',
    ],
  },

  // ==================== A2 (2) ====================
  {
    id: 'tut-it-v9-3',
    languageCode: 'it',
    titlePt: 'Check-in no Hotel e Troca de Quarto',
    titleEn: 'Check-in in hotel e cambio camera',
    level: 'A2',
    personaName: 'Federica',
    personaRole: 'Receptionist di un albergo a Roma',
    settingPt: 'Você fez o check-in, mas percebeu que o quarto dá para uma rua barulhenta e o ar-condicionado não funciona bem. Peça uma troca com educação.',
    goalsPt: [
      'Confirmar sua reserva e pedir a chave',
      'Explicar o problema com o barulho ou climatização',
      'Solicitar um quarto mais silencioso',
    ],
    openingEn: 'Benvenuto all’Hotel Quirinale! Ha già una prenotazione a suo nome?',
    openingPt: 'Bem-vindo ao Hotel Quirinale! Já tem uma reserva em seu nome?',
    initialSuggestions: [
      'Sì, ho prenotato una camera singola per tre notti.',
      'Mi dispiace disturbarla, ma la camera è un po’ rumorosa.',
      'Sarebbe possibile cambiare stanza con una più tranquilla?',
    ],
  },
  {
    id: 'tut-it-v9-4',
    languageCode: 'it',
    titlePt: 'Nos Correios: Enviando uma Encomenda',
    titleEn: 'Alle Poste: spedire un pacco',
    level: 'A2',
    personaName: 'Roberto',
    personaRole: 'Impiegato delle Poste Italiane',
    settingPt: 'Você precisa enviar uma caixa com livros e lembranças para o Brasil, escolher o tipo de envio e confirmar o prazo de entrega.',
    goalsPt: [
      'Informar o destino da encomenda',
      'Perguntar o valor do envio padrão e do expresso',
      'Confirmar quantos dias úteis leva para chegar',
    ],
    openingEn: 'Buongiorno, prenda pure il numero... Ah, tocca a lei! Cosa deve spedire?',
    openingPt: 'Bom dia, pegue a senha... Ah, é a sua vez! O que precisa enviar?',
    initialSuggestions: [
      'Vorrei spedire questo pacco in Brasile, per favore.',
      'Quanto costa la spedizione standard rispetto a quella veloce?',
      'Quanti giorni lavorativi ci vogliono per la consegna?',
    ],
  },

  // ==================== B1 (2) ====================
  {
    id: 'tut-it-v9-5',
    languageCode: 'it',
    titlePt: 'Entrevista de Emprego: Pontos Fortes e Projetos',
    titleEn: 'Colloquio di lavoro: punti di forza ed esperienza',
    level: 'B1',
    personaName: 'Dott.ssa Conti',
    personaRole: 'Responsabile Risorse Umane',
    settingPt: 'Você está em uma entrevista para uma vaga de analista em uma empresa italiana e precisa destacar experiências anteriores e pontos fortes.',
    goalsPt: [
      'Resumir sua experiência profissional relevante',
      'Citar dois pontos fortes com exemplos práticos',
      'Fazer uma pergunta inteligente sobre a equipe ou metas',
    ],
    openingEn: 'Buongiorno e grazie per essere qui. Mi racconti brevemente il suo percorso professionale finora.',
    openingPt: 'Bom dia e obrigado por estar aqui. Conte-me brevemente sua trajetória profissional até agora.',
    initialSuggestions: [
      'Ho lavorato tre anni nel settore digitale, gestendo progetti con clienti europei.',
      'Il mio punto di forza è l’organizzazione unita alla capacità di lavorare in squadra.',
      'Come è strutturato il team con cui collaborerei ogni giorno?',
    ],
  },
  {
    id: 'tut-it-v9-6',
    languageCode: 'it',
    titlePt: 'Contrato de Aluguel e Manutenção do Apartamento',
    titleEn: 'Contratto d’affitto e manutenzione dell’appartamento',
    level: 'B1',
    personaName: 'Signor Bellini',
    personaRole: 'Proprietario dell’appartamento',
    settingPt: 'Você vai assinar um contrato de aluguel em Turim e quer esclarecer cláusulas sobre condomínio, caução e quem paga reparos.',
    goalsPt: [
      'Perguntar se as despesas de condomínio estão incluídas',
      'Confirmar o valor do depósito caução e o prazo de aviso prévio',
      'Combinar como funcionam pequenos reparos de manutenção',
    ],
    openingEn: 'Ecco la bozza del contratto. Prima di firmare, c’è qualche dettaglio che vuole chiarire?',
    openingPt: 'Aqui está a minuta do contrato. Antes de assinar, há algum detalhe que queira esclarecer?',
    initialSuggestions: [
      'Le spese condominiali e il riscaldamento sono inclusi nell’affitto mensile?',
      'Quanti mesi di caparra sono richiesti e qual è il preavviso per lasciare la casa?',
      'Se si rompe la caldaia, la riparazione spetta al proprietario?',
    ],
  },

  // ==================== B2 (2) ====================
  {
    id: 'tut-it-v9-7',
    languageCode: 'it',
    titlePt: 'Negoziazione salariale e obiettivi di performance',
    titleEn: 'Negoziazione salariale e obiettivi di performance',
    level: 'B2',
    personaName: 'Marco Ferraro',
    personaRole: 'Direttore Operativo',
    settingPt: 'Dopo un anno di ottimi risultati, hai chiesto un incontro per negoziare un aumento salariale, benefit e obiettivi del prossimo ciclo.',
    goalsPt: [
      'Presentare risultati misurabili dell’ultimo anno',
      'Proporre una fascia di adeguamento con argomenti oggettivi',
      'Negoziare benefit aggiuntivi (lavoro ibrido o bonus)',
    ],
    openingEn: 'Grazie di aver chiesto questo incontro. So che l’anno scorso hai seguito progetti complessi: come valuti il tuo percorso?',
    openingPt: 'Grazie di aver chiesto questo incontro. So che l’anno scorso hai seguito progetti complessi: come valuti il tuo percorso?',
    initialSuggestions: [
      'Nell’ultimo anno ho ridotto i tempi di consegna del 20% e formato due nuovi colleghi.',
      'Alla luce di questi risultati, vorrei discutere un adeguamento della retribuzione.',
      'Oltre al fisso, sarebbe possibile prevedere un bonus legato agli obiettivi trimestrali?',
    ],
  },
  {
    id: 'tut-it-v9-8',
    languageCode: 'it',
    titlePt: 'Privacy digitale e intelligenza artificiale in azienda',
    titleEn: 'Privacy digitale e intelligenza artificiale in azienda',
    level: 'B2',
    personaName: 'Avv. Giulia Neri',
    personaRole: 'Responsabile Compliance e Protezione Dati',
    settingPt: 'Partecipi a un comitato interno che discute limiti etici e rischi per la privacy nell’adozione di strumenti di IA generativa in azienda.',
    goalsPt: [
      'Segnalare un rischio concreto di fuga di dati dei clienti',
      'Fare una concessione argomentativa usando «nonostante / sebbene»',
      'Proporre una linea guida pratica di governance',
    ],
    openingEn: 'Molti reparti spingono per adottare subito strumenti di IA generativa. Qual è la tua posizione sui rischi per la privacy?',
    openingPt: 'Molti reparti spingono per adottare subito strumenti di IA generativa. Qual è la tua posizione sui rischi per la privacy?',
    initialSuggestions: [
      'Sebbene l’IA acceleri il lavoro quotidiano, non possiamo inserire dati sensibili su server esterni.',
      'Occorre definire linee guida chiare e formare il personale prima dell’adozione su larga scala.',
      'Propongo una fase pilota con dati anonimizzati e audit trimestrali.',
    ],
  },

  // ==================== C1 (2) ====================
  {
    id: 'tut-it-v9-9',
    languageCode: 'it',
    titlePt: 'Revisione di clausole contrattuali e recesso',
    titleEn: 'Revisione di clausole contrattuali e recesso',
    level: 'C1',
    personaName: 'Avv. Lorenzo Visconti',
    personaRole: 'Consulente legale societario',
    settingPt: 'Rappresenti la tua azienda nella revisione di un contratto di fornitura strategica e devi rinegoziare la clausola di responsabilità e recesso.',
    goalsPt: [
      'Contestare una clausola asimmetrica di responsabilità civile',
      'Proporre una formulazione alternativa con massimale proporzionato',
      'Definire condizioni chiare per il recesso senza penali in caso di inadempimento',
    ],
    openingEn: 'Abbiamo esaminato la vostra bozza, ma l’articolo 12 sulla responsabilità illimitata ci sembra difficilmente sostenibile. Come intendete procedere?',
    openingPt: 'Abbiamo esaminato la vostra bozza, ma l’articolo 12 sulla responsabilità illimitata ci sembra difficilmente sostenibile. Come intendete procedere?',
    initialSuggestions: [
      'Comprendiamo la vostra riserva; siamo disposti a introdurre un massimale proporzionato al valore annuo del contratto.',
      'Tuttavia, in caso di violazione grave della riservatezza, la limitazione non dovrebbe applicarsi.',
      'Riformuliamo inoltre il diritto di recesso con un preavviso di sessanta giorni e senza penali.',
    ],
  },
  {
    id: 'tut-it-v9-10',
    languageCode: 'it',
    titlePt: 'Tavola rotonda: bioetica e regolamentazione medica',
    titleEn: 'Tavola rotonda: bioetica e regolamentazione medica',
    level: 'C1',
    personaName: 'Prof.ssa Elena Marchetti',
    personaRole: 'Moderatrice di un simposio scientifico a Bologna',
    settingPt: 'Sei relatore in un simposio sull’editing genetico e l’IA diagnostica e devi articolare argomenti etici con linguaggio diplomatico e preciso.',
    goalsPt: [
      'Distinguere il beneficio terapeutico dall’uso puramente migliorativo',
      'Usare attenuazione diplomatica (hedging) nel rispondere a un’obiezione',
      'Concludere con una sintesi equilibrata tra innovazione e precauzione',
    ],
    openingEn: 'Nel suo intervento ha sottolineato l’urgenza di norme condivise. Non teme però che un eccesso di regolamentazione freni la ricerca clinica?',
    openingPt: 'Nel suo intervento ha sottolineato l’urgenza di norme condivise. Non teme però che un eccesso di regolamentazione freni la ricerca clinica?',
    initialSuggestions: [
      'È un’obiezione legittima; tuttavia, l’assenza di regole chiare rischia di minare la fiducia dei pazienti.',
      'Occorre distinguere nettamente tra applicazioni terapeutiche validate e sperimentazioni prive di controllo etico.',
      'Una governance trasparente non ostacola l’innovazione: al contrario, ne garantisce la sostenibilità nel tempo.',
    ],
  },
];
