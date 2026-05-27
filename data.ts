/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SentencePair, QuizQuestion, GrammarQuestion } from "./types";

export const APP_VERSION = "1.0.0";

export const TEXT_SENTENCES: SentencePair[] = [
  {
    id: 1,
    spanish: "Me llamo Lucía.",
    armenian: "Իմ անունը Լուսիա է։",
    verbs: [
      { spanish: "me llamo", infinitive: "llamarse", armenian: "ինձ անվանում են / անունս է", role: "Pronominal verb" }
    ],
    vocabulary: [
      { es: "me llamo", hy: "իմ անունն է" },
      { es: "Lucía", hy: "Լուսիա" }
    ]
  },
  {
    id: 2,
    spanish: "Vivo en una ciudad pequeña y bonita.",
    armenian: "Ես ապրում եմ փոքր և գեղեցիկ քաղաքում։",
    verbs: [
      { spanish: "vivo", infinitive: "vivir", armenian: "ապրում եմ", role: "1st person singular (yo)" }
    ],
    vocabulary: [
      { es: "ciudad", hy: "քաղաք" },
      { es: "pequeña", hy: "փոքր" },
      { es: "bonita", hy: "գեղեցիկ" }
    ]
  },
  {
    id: 3,
    spanish: "En mi ciudad hay una plaza, un parque, una escuela, una cafetería y muchas tiendas.",
    armenian: "Իմ քաղաքում կա հրապարակ, այգի, դպրոց, սրճարան և շատ խանութներ։",
    verbs: [
      { spanish: "hay", infinitive: "haber", armenian: "կա / կան (անձնական չէ)", role: "Impersonal existence" }
    ],
    vocabulary: [
      { es: "plaza", hy: "հրապարակ" },
      { es: "parque", hy: "այգի, պուրակ" },
      { es: "escuela", hy: "դպրոց" },
      { es: "cafetería", hy: "սրճարան" },
      { es: "muchas tiendas", hy: "շատ խանութներ" }
    ]
  },
  {
    id: 4,
    spanish: "Por la mañana camino por la calle principal.",
    armenian: "Առավոտյան ես քայլում եմ գլխավոր փողոցով։",
    verbs: [
      { spanish: "camino", infinitive: "caminar", armenian: "քայլում եմ", role: "1st person singular (yo)" }
    ],
    vocabulary: [
      { es: "por la mañana", hy: "առավոտյան" },
      { es: "camino", hy: "ես քայլում եմ" },
      { es: "calle", hy: "փողոց" },
      { es: "principal", hy: "գլխավոր" }
    ]
  },
  {
    id: 5,
    spanish: "Veo coches, autobuses y bicicletas.",
    armenian: "Տեսնում եմ մեքենաներ, ավտոբուսներ և հեծանիվներ։",
    verbs: [
      { spanish: "veo", infinitive: "ver", armenian: "տեսնում եմ", role: "1st person singular (yo)" }
    ],
    vocabulary: [
      { es: "coches", hy: "մեքենաներ" },
      { es: "autobuses", hy: "ավտոբուսներ" },
      { es: "bicicletas", hy: "հեծանիվներ" }
    ]
  },
  {
    id: 6,
    spanish: "La gente va al trabajo, a la escuela o al mercado.",
    armenian: "Մարդիկ գնում են աշխատանքի, դպրոց կամ շուկա։",
    verbs: [
      { spanish: "va", infinitive: "ir", armenian: "գնում է", role: "3rd person singular (la gente)" }
    ],
    vocabulary: [
      { es: "la gente", hy: "մարդիկ (եզ․ թվով)" },
      { es: "trabajo", hy: "աշխատանք" },
      { es: "mercado", hy: "շուկա" }
    ]
  },
  {
    id: 7,
    spanish: "Hoy voy al centro con mi amiga Ana.",
    armenian: "Այսօր ես գնում եմ կենտրոն իմ ընկերուհի Անայի հետ։",
    verbs: [
      { spanish: "voy", infinitive: "ir", armenian: "գնում եմ", role: "1st person singular (yo)" }
    ],
    vocabulary: [
      { es: "hoy", hy: "այսօր" },
      { es: "al centro", hy: "կենտրոն" },
      { es: "amiga", hy: "ընկերուհի" }
    ]
  },
  {
    id: 8,
    spanish: "Primero entramos en una cafetería.",
    armenian: "Սկզբում մտնում ենք սրճարան։",
    verbs: [
      { spanish: "entramos", infinitive: "entrar", armenian: "մտնում ենք", role: "1st person plural (nosotros)" }
    ],
    vocabulary: [
      { es: "primero", hy: "սկբում, նախ" },
      { es: "entramos en", hy: "մտնում ենք (ինչ-որ տեղ)" }
    ]
  },
  {
    id: 9,
    spanish: "Yo tomo un café con leche y Ana toma un zumo de naranja.",
    armenian: "Ես խմում եմ կաթով սուրճ, իսկ Անան խմում է նարնջի հյութ։",
    verbs: [
      { spanish: "tomo", infinitive: "tomar", armenian: "վերցնում եմ / խմում եմ", role: "1st person singular (yo)" },
      { spanish: "toma", infinitive: "tomar", armenian: "վերցնում է / խմում է", role: "3rd person singular (Ana)" }
    ],
    vocabulary: [
      { es: "café con leche", hy: "կաթով սուրճ" },
      { es: "zumo", hy: "հյութ" },
      { es: "naranja", hy: "նարինջ" }
    ]
  },
  {
    id: 10,
    spanish: "Después visitamos una tienda de libros.",
    armenian: "Հետո այցելում ենք գրքերի խանութ։",
    verbs: [
      { spanish: "visitamos", infinitive: "visitar", armenian: "այցելում ենք", role: "1st person plural (nosotros)" }
    ],
    vocabulary: [
      { es: "después", hy: "հետո, այնուհետև" },
      { es: "tienda de libros", hy: "գրքերի խանութ" }
    ]
  },
  {
    id: 11,
    spanish: "Me gustan mucho los libros de aventuras.",
    armenian: "Ինձ շատ են դուր գալիս արկածային գրքերը։",
    verbs: [
      { spanish: "me gustan", infinitive: "gustar", armenian: "դուր են գալիս ինձ", role: "3rd person plural with 'me'" }
    ],
    vocabulary: [
      { es: "me gustan mucho", hy: "ինձ շատ են դուր գալիս" },
      { es: "libros", hy: "գրքեր" },
      { es: "aventuras", hy: "արկածներ" }
    ]
  },
  {
    id: 12,
    spanish: "Más tarde vamos al parque.",
    armenian: "Ավելի ուշ գնում ենք այգի։",
    verbs: [
      { spanish: "vamos", infinitive: "ir", armenian: "գնում ենք", role: "1st person plural (nosotros)" }
    ],
    vocabulary: [
      { es: "más tarde", hy: "ավելի ուշ" },
      { es: "parque", hy: "այգի" }
    ]
  },
  {
    id: 13,
    spanish: "En el parque hay árboles, flores y bancos.",
    armenian: "Այգում կան ծառեր, ծաղիկներ և նստարաններ։",
    verbs: [
      { spanish: "hay", infinitive: "haber", armenian: "կան", role: "Impersonal existence" }
    ],
    vocabulary: [
      { es: "árboles", hy: "ծառեր" },
      { es: "flores", hy: "ծաղիկներ" },
      { es: "bancos", hy: "նստարաններ" }
    ]
  },
  {
    id: 14,
    spanish: "Los niños juegan, las personas pasean y algunos perros corren.",
    armenian: "Երեխաները խաղում են, մարդիկ զբոսնում են, իսկ մի քանի շներ վազում են։",
    verbs: [
      { spanish: "juegan", infinitive: "jugar", armenian: "խաղում են", role: "3rd person plural (niños, stem-changing u->ue)" },
      { spanish: "pasean", infinitive: "pasear", armenian: "զբոսնում են", role: "3rd person plural (personas)" },
      { spanish: "corren", infinitive: "correr", armenian: "վազում են", role: "3rd person plural (perros)" }
    ],
    vocabulary: [
      { es: "niños", hy: "երեխաներ" },
      { es: "gente/personas", hy: "մարդիկ" },
      { es: "algunos perros", hy: "որոշ շներ" }
    ]
  },
  {
    id: 15,
    spanish: "Por la tarde volvemos a casa en autobús.",
    armenian: "Կեսօրից հետո մենք վերադառնում ենք տուն ավտոբուսով։",
    verbs: [
      { spanish: "volvemos", infinitive: "volver", armenian: "վերադառնում ենք", role: "1st person plural (nosotros)" }
    ],
    vocabulary: [
      { es: "por la tarde", hy: "կեսօրից հետո / երեկոյան" },
      { es: "volvemos a casa", hy: "վերադառնում ենք տուն" },
      { es: "en autobús", hy: "ավտոբուսով" }
    ]
  },
  {
    id: 16,
    spanish: "Me gusta mi ciudad porque es tranquila, cómoda y agradable.",
    armenian: "Ինձ դուր է գալիս իմ քաղաքը, որովհետև այն հանգիստ է, հարմար և հաճելի։",
    verbs: [
      { spanish: "me gusta", infinitive: "gustar", armenian: "դուր է գալիս ինձ", role: "3rd person singular with 'me'" },
      { spanish: "es", infinitive: "ser", armenian: "է", role: "3rd person singular (la ciudad)" }
    ],
    vocabulary: [
      { es: "porque", hy: "որովհետև" },
      { es: "tranquila", hy: "հանգիստ" },
      { es: "cómoda", hy: "հարմար, հարմարավետ" },
      { es: "agradable", hy: "հաճելի" }
    ]
  }
];

export const STORY_QUIZ: QuizQuestion[] = [
  {
    id: 1,
    questionEs: "¿Cómo se llama la protagonista y dónde vive?",
    questionHy: "Ի՞նչ է հերոսուհու անունը և որտե՞ղ է նա ապրում:",
    options: [
      { textEs: "Se llama Lucía y vive en una ciudad pequeña", textHy: "Անունը Լուսիա է, և ապրում է փոքր քաղաքում", isCorrect: true },
      { textEs: "Se llama Ana y vive en una ciudad grande", textHy: "Անունը Անա է, և ապրում է մեծ քաղաքում", isCorrect: false },
      { textEs: "Se llama María y vive en un pueblo de montaña", textHy: "Անունը Մարիա է, և ապրում է լեռնային գյուղում", isCorrect: false }
    ],
    explanationEs: "En el texto, ella dice: 'Me llamo Lucía. Vivo en una ciudad pequeña y bonita'.",
    explanationHy: "Տեքստում նա ասում է. «Իմ անունը Լուսիա է։ Ես ապրում եմ փոքր և գեղեցիկ քաղաքում»։"
  },
  {
    id: 2,
    questionEs: "¿Qué medios de transporte ve por la mañana en la calle principal?",
    questionHy: "Ի՞նչ տրանսպորտային միջոցներ է նա տեսնում առավոտյան գլխավոր փողոցում:",
    options: [
      { textEs: "Coches, autobuses y bicicletas", textHy: "Մեքենաներ, ավտոբուսներ և հեծանիվներ", isCorrect: true },
      { textEs: "Solo trenes y tranvías", textHy: "Միայն գնացքներ և տրամվայներ", isCorrect: false },
      { textEs: "Coches, motos y barcos", textHy: "Մեքենաներ, մոտոցիկլետներ և նավեր", isCorrect: false }
    ],
    explanationEs: "El texto menciona: 'Por la mañana camino por la calle principal. Veo coches, autobuses y bicicletas'.",
    explanationHy: "Տեքստում նշվում է. «Առավոտյան ես քայլում եմ գլխավոր փողոցով։ Տեսնում եմ մեքենաներ, ավտոբուսներ և հեծանիվներ»։"
  },
  {
    id: 3,
    questionEs: "¿A dónde van Lucía y su amiga Ana primero?",
    questionHy: "Ո՞ւր են գնում Լուսիան և նրա ընկերուհի Անան ամենասկզբում:",
    options: [
      { textEs: "A una tienda de ropa", textHy: "Հագուստի խանութ", isCorrect: false },
      { textEs: "A una cafetería", textHy: "Սրճարան", isCorrect: true },
      { textEs: "Directo al parque", textHy: "Ուղիղ այգի", isCorrect: false }
    ],
    explanationEs: "El texto dice: 'Primero entramos en una cafetería'.",
    explanationHy: "Տեքստում ասվում է. «Սկզբում մտնում ենք սրճարան»։"
  },
  {
    id: 4,
    questionEs: "¿Qué toma cada una en la cafetería?",
    questionHy: "Ի՞նչ է խմում նրանցից յուրաքանչյուրը սրճարանում:",
    options: [
      { textEs: "Lucía toma té y Ana toma batido de chocolate", textHy: "Լուսիան թեյ է խմում, իսկ Անան՝ շոկոլադե կոկտեյլ", isCorrect: false },
      { textEs: "Lucía toma zumo de manzana y Ana un café solo", textHy: "Լուսիան խնձորի հյութ է խմում, իսկ Անան՝ սև սուրճ", isCorrect: false },
      { textEs: "Lucía toma un café con leche y Ana toma un zumo de naranja", textHy: "Լուսիան խմում է կաթով սուրճ, իսկ Անան՝ նարնջի հյութ", isCorrect: true }
    ],
    explanationEs: "El texto dice: 'Yo tomo un café con leche y Ana toma un zumo de naranja'.",
    explanationHy: "Տեքստում ասվում է. «Ես խմում եմ կաթով սուրճ, իսկ Անան խմում է նարնջի հյութ»։"
  },
  {
    id: 5,
    questionEs: "¿Qué cosas le gustan leer a Lucía?",
    questionHy: "Ինչպիսի՞ գրքեր է սիրում կարդալ Լուսիան:",
    options: [
      { textEs: "Libros de ciencias y tecnología", textHy: "Գիտական և տեխնիկական գրքեր", isCorrect: false },
      { textEs: "Libros de aventuras", textHy: "Արկածային գրքեր", isCorrect: true },
      { textEs: "Revistas de moda", textHy: "Նորաձևության ամսագրեր", isCorrect: false }
    ],
    explanationEs: "El texto dice: 'Después visitamos una tienda de libros. Me gustan mucho los libros de aventuras'.",
    explanationHy: "Տեքստում ասվում է. «Հետո այցելում ենք գրքերի խանութ։ Ինձ շատ են դուր գալիս արկածային գրքերը»։"
  },
  {
    id: 6,
    questionEs: "¿Por qué le gusta su ciudad a Lucía?",
    questionHy: "Ինչո՞ւ է Լուսիային դուր գալիս իր քաղաքը:",
    options: [
      { textEs: "Porque es tranquila, cómoda y agradable", textHy: "Որովհետև այն հանգիստ է, հարմար և հաճելի", isCorrect: true },
      { textEs: "Porque tiene monumentos antiguos y museos gratis", textHy: "Որովհետև այն ունի հնագույն հուշարձաններ և անվճար թանգարաններ", isCorrect: false },
      { textEs: "Porque vive cerca de la playa y hace calor", textHy: "Որովհետև նա ապրում է լողափին մոտ և այնտեղ տաք է", isCorrect: false }
    ],
    explanationEs: "Al final ella explica: 'Me gusta mi ciudad porque es tranquila, cómoda y agradable'.",
    explanationHy: "Վերջում նա բացատրում է. «Ինձ դուր է գալիս իմ քաղաքը, որովհետև այն հանգիստ է, հարմար և հաճելի»։"
  }
];

export const GRAMMAR_BOARD_QUESTIONS: GrammarQuestion[] = [
  {
    id: 1,
    sentenceEs: "Yo _______ en una casa bonita en Madrid. (vivir)",
    translationHy: "Ես ապրում եմ Մադրիդի մի գեղեցիկ տանը։",
    options: ["vivo", "vives", "vive", "vivimos"],
    correctAnswer: "vivo",
    verb: "vivir",
    subject: "Yo",
    explanation: "For '-ir' verbs like 'vivir', the 'Yo' form ends in '-o' (vivo)."
  },
  {
    id: 2,
    sentenceEs: "Nosotros _______ por el parque por la tarde. (caminar)",
    translationHy: "Մենք կեսօրից հետո քայլում ենք այգով։",
    options: ["camino", "caminas", "caminamos", "caminan"],
    correctAnswer: "caminamos",
    verb: "caminar",
    subject: "Nosotros",
    explanation: "For '-ar' verbs like 'caminar', the 'Nosotros' form ends in '-amos' (caminamos)."
  },
  {
    id: 3,
    sentenceEs: "¿Tú ________ al café con leche o al zumo? (preferir - e->ie)",
    translationHy: "Դու նախընտրո՞ւմ ես կաթով սուրճը, թե՞ հյութը։",
    options: ["prefiero", "prefieres", "prefiere", "preferimos"],
    correctAnswer: "prefieres",
    verb: "preferir",
    subject: "Tú",
    explanation: "'Preferir' has a stem-change e->ie. The 'Tú' form is 'prefieres'."
  },
  {
    id: 4,
    sentenceEs: "Ellos _______ a casa en autobús escolar. (volver - o->ue)",
    translationHy: "Նրանք վերադառնում են տուն դպրոցական ավտոբուսով։",
    options: ["vuelvo", "volvemos", "vuelven", "vuelve"],
    correctAnswer: "vuelven",
    verb: "volver",
    subject: "Ellos",
    explanation: "'Volver' is o->ue stem-changing. For 'Ellos', it becomes 'vuelven'."
  },
  {
    id: 5,
    sentenceEs: "Ana ________ un zumo de naranja delicioso. (tomar)",
    translationHy: "Անան խմում է համեղ նարնջի հյութ։",
    options: ["tomo", "toma", "toman", "tomamos"],
    correctAnswer: "toma",
    verb: "tomar",
    subject: "Él/Ella (Ana)",
    explanation: "For '-ar' verbs, the third person singular ending is '-a' (toma)."
  },
  {
    id: 6,
    sentenceEs: "Nosotros ________ al centro en metro hoy. (ir - irregular)",
    translationHy: "Մենք այսօր մետրոյով գնում ենք կենտրոն։",
    options: ["voy", "vas", "vamos", "van"],
    correctAnswer: "vamos",
    verb: "ir",
    subject: "Nosotros",
    explanation: "The verb 'ir' (to go) is highly irregular. The 'Nosotros' form is 'vamos'."
  },
  {
    id: 7,
    sentenceEs: "Los niños ________ alegremente en la plaza. (jugar - u->ue)",
    translationHy: "Երեխաները ուրախ խաղում են հրապարակում։",
    options: ["jugamos", "juegan", "juega", "juegas"],
    correctAnswer: "juegan",
    verb: "jugar",
    subject: "Ellos (Los niños)",
    explanation: "'Jugar' has a stem-change u->ue. For 'Ellos', it forms 'juegan'."
  },
  {
    id: 8,
    sentenceEs: "Yo ________ que el libro de aventuras es emocionante. (pensar - e->ie)",
    translationHy: "Ես կարծում եմ (մտածում եմ), որ արկածային գիրքը հուզիչ է։",
    options: ["pienso", "piensas", "piensa", "pensamos"],
    correctAnswer: "pienso",
    verb: "pensar",
    subject: "Yo",
    explanation: "'Pensar' is e->ie stem-changing. The 'Yo' form is 'pienso'."
  },
  {
    id: 9,
    sentenceEs: "La ciudad ________ muy cómoda y segura. (ser - irregular)",
    translationHy: "Քաղաքը շատ հարմարավետ է և անվտանգ։",
    options: ["soy", "eres", "es", "somos"],
    correctAnswer: "es",
    verb: "ser",
    subject: "Él/Ella/Eso",
    explanation: "'Ser' is irregular. For a singular noun (la ciudad), the form is 'es'."
  },
  {
    id: 10,
    sentenceEs: "En el parque _______ muchos árboles hermosos. (existir/haber)",
    translationHy: "Այգում կան շատ գեղեցիկ ծառեր։",
    options: ["hay", "he", "han", "habemos"],
    correctAnswer: "hay",
    verb: "haber",
    subject: "Impersonal",
    explanation: "'Hay' is the impersonal form of 'haber' used to express 'there is' or 'there are'."
  },
  {
    id: 11,
    sentenceEs: "Yo ________ coches y autobuses en la avenida. (ver - irregular yo)",
    translationHy: "Ես մեքենաներ և ավտոբուսներ եմ տեսնում պողոտայում։",
    options: ["veo", "ves", "ve", "vemos"],
    correctAnswer: "veo",
    verb: "ver",
    subject: "Yo",
    explanation: "The verb 'ver' has an irregular yo form 'veo'; other forms are regular."
  },
  {
    id: 12,
    sentenceEs: "¿Dónde ________ vosotros los fines de semana? (vivir)",
    translationHy: "Որտե՞ղ եք ապրում դուք (հոգնակի) հանգստյան օրերին։",
    options: ["vivo", "vives", "vivimos", "vivís"],
    correctAnswer: "vivís",
    verb: "vivir",
    subject: "Vosotros",
    explanation: "For 'vivir' with 'Vosotros', the ending is '-ís' -> 'vivís'."
  },
  {
    id: 13,
    sentenceEs: "Ellas ________ una ensalada fresca. (comer)",
    translationHy: "Նրանք (աղջիկները) թարմ աղցան են ուտում։",
    options: ["como", "comes", "comen", "comemos"],
    correctAnswer: "comen",
    verb: "comer",
    subject: "Ellas",
    explanation: "For '-er' verbs, the 'Ellas/Ellos/Ustedes' ending is '-en' (comen)."
  },
  {
    id: 14,
    sentenceEs: "Yo ________ un café en el bar por la mañana. (pedir - e->i)",
    translationHy: "Առավոտյան սրճարանում ես սուրճ եմ պատվիրում։",
    options: ["pido", "pedimos", "pides", "pide"],
    correctAnswer: "pido",
    verb: "pedir",
    subject: "Yo",
    explanation: "'Pedir' is a stem-changing verb (e->i). The 'Yo' form is 'pido'."
  },
  {
    id: 15,
    sentenceEs: "Nosotros ________ el mapa de la ciudad. (tener - irregular/e->ie)",
    translationHy: "Մենք ունենք քաղաքի քարտեզը։",
    options: ["tengo", "tienes", "tenemos", "tienen"],
    correctAnswer: "tenemos",
    verb: "tener",
    subject: "Nosotros",
    explanation: "'Tener' is irregular. Its 'Nosotros' form is regular: 'tenemos'."
  },
  {
    id: 16,
    sentenceEs: "Tú ________ español muy bien en la clase. (hablar)",
    translationHy: "Դու դասարանում շատ լավ խոսում ես իսպաներեն։",
    options: ["hablo", "hablas", "habla", "hablan"],
    correctAnswer: "hablas",
    verb: "hablar",
    subject: "Tú",
    explanation: "For '-ar' verbs, the 'Tú' form ends in '-as' (hablas)."
  },
  {
    id: 17,
    sentenceEs: "El tren ________ a las ocho de la mañana. (salir - irregular yo)",
    translationHy: "Գնացքը մեկնում է առավոտյան ժամը ութին։",
    options: ["salgo", "sales", "sale", "salimos"],
    correctAnswer: "sale",
    verb: "salir",
    subject: "Él/Ella (El tren)",
    explanation: "Third person singular of 'salir' is 'sale'. (Only 'yo' is irregular: 'salgo')."
  },
  {
    id: 18,
    sentenceEs: "¿Qué ________ tú hoy por la tarde? (hacer - irregular yo)",
    translationHy: "Ի՞նչ ես անում դու այսօր կեսօրից հետո։",
    options: ["hago", "haces", "hace", "hacemos"],
    correctAnswer: "haces",
    verb: "hacer",
    subject: "Tú",
    explanation: "The 'Tú' form of 'hacer' is 'haces'. (Only the 'yo' form is irregular: 'hago')."
  },
  {
    id: 19,
    sentenceEs: "Yo ________ mi mochila en la mesa. (poner - irregular yo)",
    translationHy: "Ես իմ ուսապարկը դնում եմ սեղանին։",
    options: ["pongo", "pones", "pone", "ponemos"],
    correctAnswer: "pongo",
    verb: "poner",
    subject: "Yo",
    explanation: "The 'Yo' form of 'poner' is irregular: 'pongo'."
  },
  {
    id: 20,
    sentenceEs: "Tú ________ muy cansado hoy por el viaje. (estar - irregular)",
    translationHy: "Դու այսօր շատ հոգնած ես ճանապարհորդությունից։",
    options: ["estoy", "estás", "está", "estamos"],
    correctAnswer: "estás",
    verb: "estar",
    subject: "Tú",
    explanation: "'Estar' is irregular. The 'Tú' form has an accent mark on the " + "'a' -> 'estás'."
  }
];
