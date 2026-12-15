// =====================================================================
// INHOUD VAN DE WEBSITE
// Alle teksten en foto's staan in dit bestand. Open het met Kladblok
// (of een code-editor) en pas de tekst tussen de aanhalingstekens aan.
//
// Een tekst wijzigen:  verander de tekst tussen " ".
// Een foto toevoegen:  zet het bestand in de map img (bv. img/kot/7.jpg)
//                      en voeg een regel "img/kot/7.jpg", toe bij "fotos".
// Een foto verwijderen: verwijder de regel in "fotos".
// Een alinea toevoegen: voeg in "tekst" een nieuwe regel tussen " " toe,
//                      gescheiden door een komma.
// Volgorde van de pagina's bovenaan: zie "paginas" (verplaats een blok).
// Contact: pas "email" aan bij "contact". Sociale media (optioneel): voeg bij "links" een blok toe,
//          bv. { "naam": "LinkedIn", "url": "https://www.linkedin.com/in/jouwnaam" }.
// Let op: tekens zoals " in een tekst moeten als \" geschreven worden.
// =====================================================================
var INHOUD = {
  "site": {
    "naam": "Xander Lievens",
    "titel": "Showcaseportfolio Xander Lievens",
    "voettekst": [
      "Xander Lievens · Bachelor Vastgoed · HOGENT",
      "Buitenschoolse activiteiten"
    ]
  },
  "over": {
    "label": "Over mij",
    "kicker": "Bachelor Vastgoed · HOGENT",
    "voornaam": "Xander",
    "achternaam": "Lievens",
    "tekst": "Ik ben Xander, 22 jaar en student Vastgoed aan HOGENT. Ik kom uit Galmaarden en leer het liefst door dingen zelf te bekijken en uit te proberen. Na twee jaar industrieel ingenieur (bouwkunde) stapte ik over naar Vastgoed. Dit semester liep ik stage als syndicus bij Syncura in Gent. Ook na mijn stage blijf ik daar als jobstudent aan de slag. Op deze website vertel ik over de activiteiten buiten mijn studie waaruit ik het meest heb geleerd.",
    "foto": "img/ik.jpg"
  },
  "interesses": {
    "titel": "Wat mij interesseert",
    "intro": "Wat mij bezighoudt naast mijn studie.",
    "items": [
      {
        "titel": "Tafeltennis",
        "tekst": "Ik speel sinds mijn twaalfde meerdere keren per week tafeltennis. In het weekend speel ik regelmatig wedstrijden in Vlaanderen."
      },
      {
        "titel": "Ironman",
        "tekst": "In de zomer van 2027 neem ik deel aan mijn eerste Ironman. Daarom besteed ik een groot deel van mijn vrije tijd aan trainen."
      },
      {
        "titel": "Jeugdtrainer",
        "tekst": "Al zes jaar geef ik tafeltennistraining aan jeugdspelers en begeleid ik sportstages."
      },
      {
        "titel": "Reizen",
        "tekst": "Ik ontdek graag nieuwe steden en plekken. In Birmingham, Toscane en Barcelona trokken vooral de architectuur en de sfeer van de steden mijn aandacht."
      }
    ]
  },
  "activiteitenTitel": "Mijn activiteiten",
  "paginas": [
    {
      "id": "kijkstage",
      "label": "Kijkstage",
      "titel": "Kijkstage",
      "intro": "Tijdens mijn tweedaagse kijkstage bij Nexus Beheer kreeg ik een brede inkijk in het werk van een syndicus.",
      "omslag": "img/nexus/nexus-kantoor-1.jpg",
      "omslagTekst": "Nexus Beheer",
      "items": [
        "kijkstage"
      ]
    },
    {
      "id": "kot-kortrijk",
      "label": "Kot Kortrijk",
      "titel": "Kot in Kortrijk",
      "intro": "Samen met mijn ouders en mijn zus kocht ik een studentenkot in Kortrijk. Ik volgde het aankoopproces van dichtbij.",
      "omslag": "img/kot/2.jpg",
      "items": [
        "kot-kortrijk"
      ]
    },
    {
      "id": "reizen",
      "label": "Reizen",
      "titel": "Reizen",
      "intro": "Tijdens drie reizen bekeek ik steden en gebouwen van dichtbij. Ik vroeg me telkens af hoe architectuur en erfgoed bijdragen aan de waarde en aantrekkingskracht van een plek.",
      "omslag": "img/covers/reizen.jpg",
      "items": [
        "birmingham",
        "toscane",
        "barcelona"
      ]
    },
    {
      "id": "bezoeken",
      "label": "Bezoeken",
      "titel": "Bezoeken en beurzen",
      "intro": "Tijdens bezoeken en beurzen zag ik hoe wonen en bouwen er in de praktijk aan toegaan: van coöperatief wonen tot nieuwe bouwtrends en circulair bouwen.",
      "omslag": "img/covers/bezoeken.jpg",
      "items": [
        "stam",
        "bis-beurs",
        "cocon"
      ]
    },
    {
      "id": "lezingen",
      "label": "Lezingen",
      "titel": "Lezingen",
      "intro": "Tijdens het leerfestival volgde ik twee lezingen: één over commercieel vastgoed bij Lidl en één over studeren en wonen in het buitenland.",
      "omslag": "img/covers/lezingen.jpg",
      "items": [
        "lidl",
        "rotterdam"
      ]
    },
    {
      "id": "cv-pop",
      "label": "CV & POP",
      "titel": "CV en POP",
      "intro": "Hier vind je mijn cv en persoonlijk ontwikkelingsplan (POP). Je kunt de pdf’s bekijken of downloaden en de Word-bestanden downloaden. Alle bestanden zijn ook samen als zip beschikbaar.",
      "omslag": "img/covers/cv-pop.jpg",
      "documenten": true
    }
  ],
  "activiteiten": [
    {
      "id": "kot-kortrijk",
      "titel": "Een studentenkot kopen in Kortrijk",
      "datum": "Zomer 2026",
      "omslag": "img/kot/2.jpg",
      "fotos": [
        "img/kot/2.jpg",
        "img/kot/6.jpg",
        "img/kot/5.jpg",
        "img/kot/4.jpg"
      ],
      "tekst": [
        "In de zomer van 2026 kocht ik samen met mijn ouders en mijn zus een studentenkot in Kortrijk. Het ligt centraal in de stad, op wandelafstand van de universiteit en hogescholen. Het pand telt zes studentenkamers met elk een eigen badkamer, een gemeenschappelijke keuken met eetruimte, een tuin en een atelier achteraan dat mogelijkheden biedt voor uitbreiding.",
        "Ik volgde het aankoopproces van dichtbij: van een eerste bezichtiging met veel andere geïnteresseerden tot een tweede bezoek dat speciaal voor ons werd ingepland. We brachten een bod uit, dat door de verkoper werd aanvaard. Daarna volgden de administratieve afhandeling, de waardebepaling door een schatter, de notariële akte en de sleuteloverdracht.",
        "Het pand heeft EPC-label F en moet energetisch worden gerenoveerd tot minstens label D. Ik leerde dat een minder gunstig EPC niet betekent dat een pand geen potentieel heeft. Gerichte ingrepen, zoals zonnepanelen, kunnen helpen om de energieprestatie te verbeteren. Tijdens het aankoopproces zag ik hoeveel partijen erbij betrokken zijn en hoe belangrijk de ligging, het rendement en de staat van een pand zijn. Die ervaring versterkte mijn interesse in vastgoedinvesteringen. Later wil ik me verder verdiepen in energie-efficiëntie en renovaties die waarde toevoegen."
      ],
      "bijschriften": {
        "img/kot/2.jpg": "De voorgevel",
        "img/kot/6.jpg": "De tuin met het atelier achteraan",
        "img/kot/5.jpg": "Het atelier",
        "img/kot/4.jpg": "Achterzijde van het pand"
      }
    },
    {
      "id": "barcelona",
      "titel": "Barcelona",
      "datum": "3 – 6 juli 2026",
      "omslag": "img/barcelona/12.jpg",
      "fotos": [
        "img/barcelona/12.jpg",
        "img/barcelona/1.jpg",
        "img/barcelona/2.jpg",
        "img/barcelona/3.jpg",
        "img/barcelona/10.jpg",
        "img/barcelona/7.jpg",
        "img/barcelona/8.jpg",
        "img/barcelona/5.jpg"
      ],
      "tekst": [
        "Van 3 tot en met 6 juli 2026 bezocht ik met mijn reisgezelschap de bekendste plekken van Barcelona. De Sagrada Família maakte indruk met haar zuilen en plafond. We bezochten ook Park Güell, met zijn kleurrijke mozaïekpaviljoens en uitzicht over de stad. Casa Milà (La Pedrera), aan de Passeig de Gràcia, viel op door de golvende gevel en gietijzeren balkons. In de Gotische Wijk bezochten we de Kathedraal van Barcelona. Onderweg zagen we ook hoe straatkunst en graffiti een hedendaagse laag aan het straatbeeld toevoegen.",
        "De reis liet me zien hoe middeleeuwse gotiek, het modernisme van Gaudí en hedendaagse invloeden samenkomen. Erfgoed en opvallende architectuur dragen bij aan de identiteit en aantrekkingskracht van een buurt of stad en kunnen zo ook de vastgoedmarkt beïnvloeden. De Sagrada Família en Park Güell trekken jaarlijks miljoenen bezoekers en zijn belangrijk voor de lokale economie. Dat motiveert me om me later meer te verdiepen in stedenbouwkundige planning en gebiedsontwikkeling."
      ],
      "bijschriften": {
        "img/barcelona/12.jpg": "Sagrada Família, geboortegevel",
        "img/barcelona/1.jpg": "Casa Milà (La Pedrera)",
        "img/barcelona/2.jpg": "Park Güell",
        "img/barcelona/3.jpg": "Kathedraal van Barcelona",
        "img/barcelona/10.jpg": "Sagrada Família vanuit de omliggende tuinen",
        "img/barcelona/7.jpg": "Binnenin de Sagrada Família",
        "img/barcelona/8.jpg": "Zuilen en plafond van Gaudí",
        "img/barcelona/5.jpg": "Met vrienden voor de Sagrada Família"
      }
    },
    {
      "id": "toscane",
      "titel": "Toscane en Bologna",
      "datum": "28 juni – 1 juli 2026",
      "omslag": "img/italie/10.jpg",
      "fotos": [
        "img/italie/10.jpg",
        "img/italie/8.jpg",
        "img/italie/5.jpg",
        "img/italie/11.jpg",
        "img/italie/16.jpg",
        "img/italie/6.jpg",
        "img/italie/1.jpg",
        "img/italie/12.jpg",
        "img/italie/15.jpg"
      ],
      "bijschriften": {
        "img/italie/10.jpg": "Duomo van Florence",
        "img/italie/8.jpg": "Duomo van Florence, voorgevel",
        "img/italie/5.jpg": "Ponte Vecchio, Florence",
        "img/italie/11.jpg": "David van Michelangelo, Galleria dell’Accademia",
        "img/italie/16.jpg": "Scheve toren van Pisa",
        "img/italie/6.jpg": "Doopkapel van Pisa",
        "img/italie/1.jpg": "Duomo di Siena",
        "img/italie/12.jpg": "Torre del Mangia, Siena",
        "img/italie/15.jpg": "Familietorens van San Gimignano"
      },
      "tekst": [
        "Van 28 juni tot 1 juli 2026 reisden we door Toscane en bezochten we steden met elk een eigen architecturaal karakter. In Pisa zagen we de Scheve Toren, de Doopkapel en de Duomo op de Piazza dei Miracoli. Lucca staat bekend om zijn goed bewaarde middeleeuwse stadswallen, waarover we konden wandelen. In Florence, de bakermat van de renaissance, bewonderden we de Duomo met de koepel van Brunelleschi en de Campanile di Giotto. We staken de Ponte Vecchio over, bezochten de Basilica di Santa Croce en zagen Michelangelo’s David in de Galleria dell’Accademia.",
        "In Siena bezochten we de Piazza del Campo, het Palazzo Pubblico met de Torre del Mangia en de gestreepte Duomo. In San Gimignano bewonderden we de middeleeuwse familietorens, waardoor de stad ook wel het ‘Manhattan van de middeleeuwen’ wordt genoemd. We eindigden in Bologna, waar we de arcades, de Due Torri en de Piazza Maggiore met de basiliek van San Petronio bezochten. Bologna huisvest de oudste universiteit van Europa.",
        "Wat me vooral is bijgebleven, is hoe architectuur door de eeuwen heen als statussymbool en uitdrukking van welvaart is gebruikt. In San Gimignano bouwden rijke families torens om elkaar te overtreffen. Dat doet denken aan het gebruik van vastgoed als statussymbool vandaag, bijvoorbeeld in skylines vol wolkenkrabbers. Ook goed bewaard erfgoed, zoals de stadswallen van Lucca en de middeleeuwse kern van San Gimignano, trekt veel bezoekers en heeft daardoor economische waarde. Deze reis versterkte mijn interesse in de relatie tussen architectuur, erfgoed en vastgoedwaarde. In mijn loopbaan wil ik me verder verdiepen in hoe erfgoed en stedenbouw bijdragen aan de waarde en aantrekkingskracht van een plek."
      ]
    },
    {
      "id": "birmingham",
      "titel": "Birmingham",
      "datum": "25 – 28 oktober 2025",
      "omslag": "img/birmingham/10.jpg",
      "fotos": [
        "img/birmingham/10.jpg",
        "img/birmingham/4.jpg",
        "img/birmingham/1.jpg",
        "img/birmingham/2.jpg",
        "img/birmingham/8.jpg",
        "img/birmingham/7.jpg"
      ],
      "tekst": [
        "Van 25 tot en met 28 oktober 2025 ging ik met mijn vader op citytrip naar Birmingham. We verkenden de stad te voet en met het openbaar vervoer en bekeken zowel historische gebouwen als hedendaagse architectuur. Vooral de futuristische gevel van het Selfridges-gebouw in het winkelcentrum Bullring & Grand Central maakte indruk. De organische vormen en duizenden metalen schijven geven het gebouw een opvallend uiterlijk.",
        "Door gebouwen van dichtbij te bekijken, ontwikkelde ik meer oog voor vormgeving, materiaalgebruik en stedelijke identiteit. Ook mijn observatievermogen en kritische blik werden sterker. Ik merkte hoe anders het is om architectuur in het echt te ervaren dan op foto’s. Die ervaring helpt me om ruimtelijke kwaliteit beter te herkennen."
      ],
      "bijschriften": {
        "img/birmingham/10.jpg": "Library of Birmingham",
        "img/birmingham/4.jpg": "Selfridges, Bullring",
        "img/birmingham/1.jpg": "St Martin in the Bull Ring",
        "img/birmingham/2.jpg": "Birmingham Town Hall",
        "img/birmingham/8.jpg": "Birmingham Museum and Art Gallery",
        "img/birmingham/7.jpg": "De Bullring-stier"
      }
    },
    {
      "id": "cocon",
      "titel": "Cocon in Sint-Niklaas",
      "datum": "14 november 2025",
      "omslag": null,
      "fotos": [],
      "tekst": [
        "Tijdens het leerfestival op 14 november 2025 bezocht ik met mijn groep Cocon in Sint-Niklaas. Een medewerkster vertelde hoe het gebouw is ontworpen en gebouwd, welke materialen zijn gebruikt en hoe men vrijwel uitsluitend herbruikbare en milieuvriendelijke materialen toepaste. We kregen ook uitleg over de kostprijs, het bouwproces en de uitdagingen bij het vinden van geschikte aannemers en materialen.",
        "Het bezoek deed me beseffen hoe complex en doordacht een duurzaam bouwproject is en hoe belangrijk de kostprijs, materiaalkeuze en milieu-impact zijn. Vooral de creativiteit die nodig is om bijna volledig met hergebruikte materialen te bouwen, is me bijgebleven. Het bezoek versterkte mijn interesse in duurzaam en circulair bouwen."
      ],
      "geenFoto": true
    },
    {
      "id": "bis-beurs",
      "titel": "BIS-beurs in Gent",
      "datum": "19 oktober 2025",
      "omslag": "img/bis/1.jpg",
      "fotos": [
        "img/bis/1.jpg"
      ],
      "tekst": [
        "Op 19 oktober 2025 bezocht ik samen met Brent Lauryssen de BIS-beurs in Flanders Expo in Gent. We bekeken standen over bouwen, verbouwen en interieur om inspiratie op te doen en nieuwe trends te ontdekken. Ook volgden we een kookworkshop bij de keukenstand van EGO, waar Roger Van Damme en Lyn Van den Broeck pannenkoeken maakten.",
        "De gesprekken met standhouders hielpen me om oplossingen voor bouw- en renovatieprojecten gerichter te vergelijken. Wat me vooral is bijgebleven, is het verschil tussen informatie lezen en oplossingen in de praktijk zien. De workshops maakten duidelijk hoe demonstraties helpen om producten en ideeën beter te begrijpen. Ook mijn communicatie- en netwerkvaardigheden en mijn analytisch denken zijn hierdoor versterkt."
      ]
    },
    {
      "id": "stam",
      "titel": "STAM en coöperatief wonen",
      "datum": "10 oktober 2025",
      "omslag": "img/stam/5.jpg",
      "fotos": [
        "img/stam/1.jpg",
        "img/stam/2.jpg",
        "img/stam/3.jpg",
        "img/stam/4.jpg",
        "img/stam/5.jpg",
        "img/stam/6.jpg"
      ],
      "tekst": [
        "Op 10 oktober 2025 bezocht ik STAM, het stadsmuseum over de geschiedenis en ontwikkeling van Gent. Van 20 juni 2025 tot 25 januari 2026 liep er een tentoonstelling over coöperatief wonen. Die liet zien hoe wooncoöperaties betaalbare, compacte woningen en gedeelde voorzieningen kunnen combineren met een hoge woonkwaliteit. Ook de kwaliteit van de private buitenruimte en de rol van de architect kwamen aan bod. Voorbeelden waren onder andere Holunderhof en Kalkbreite in Zürich, Le Bled in Lausanne, Limmatfeld in Dietikon, Sam Rieme in München, La Borda en La Balma in Barcelona en De Warren in Amsterdam.",
        "De tentoonstelling liet me zien dat wonen meer omvat dan alleen een dak boven je hoofd: ook samenleven, gedeelde verantwoordelijkheid en de kwaliteit van de ruimte spelen een rol. Ik vond het inspirerend dat bewoners samen eigenaar zijn en meebeslissen over het ontwerp en beheer. Wooncoöperaties kunnen bijdragen aan meer betaalbare woningen, sociaal contact en duurzame woonkwaliteit."
      ]
    },
    {
      "id": "lidl",
      "titel": "Lezing commercieel vastgoed bij Lidl",
      "datum": "21 maart 2025",
      "omslag": null,
      "fotos": [],
      "tekst": [
        "Op 21 maart 2025 volgde ik tijdens het leerfestival een lezing over commercieel vastgoed bij Lidl, onderdeel van de Schwarz-groep. De spreker vertelde hoe Lidl vastgoedprojecten ontwikkelt en beheert, van standaardwinkels tot gemengde projecten en filialen met een gevel die beter aansluit bij de omgeving. Ook duurzaamheid kwam aan bod. Volgens de spreker werd toen 16% van het totale energieverbruik zelf opgewekt met zonnepanelen, laadpunten voor elektrische auto’s en een eigen windmolen. Verder werd een nieuw filiaal in Brussel besproken dat in 2026 zou openen, met een grotere winkeloppervlakte, een ruimer assortiment en een hogere omzetverwachting.",
        "Ik volgde de lezing om te begrijpen hoe een groot bedrijf zijn vastgoedstrategie combineert met duurzaamheid en efficiënt ruimtegebruik. Ze liet zien hoe commerciële keuzes samenhangen met architectuur en maatschappelijke ontwikkelingen. Dat versterkte mijn interesse in de relatie tussen vastgoed, economie en duurzaamheid."
      ],
      "geenFoto": true
    },
    {
      "id": "rotterdam",
      "titel": "Lezing over Erasmus in Rotterdam",
      "datum": "14 november 2024",
      "omslag": null,
      "fotos": [],
      "tekst": [
        "Tijdens het leerfestival op 14 november 2024 volgde ik een lezing van een student die op Erasmus was geweest in Rotterdam. Hij vertelde wat zo’n uitwisseling inhoudt: een nieuwe stad ontdekken, een internationaal netwerk opbouwen, uitdagingen aangaan en het studentenleven ervaren. Hij deelde zijn ervaringen met de moderne architectuur, het nachtleven en de multiculturele sfeer van de stad. Ook sprak hij over huisvesting, onder meer via SSH en de private huurmarkt, en over aspecten van de Nederlandse cultuur, zoals directe communicatie, fietscultuur, gezelligheid en tolerantie.",
        "De lezing maakte me bewust van de waarde van internationale ervaringen voor persoonlijke en professionele groei. In een nieuwe omgeving zijn openheid, zelfstandigheid en flexibiliteit belangrijk, net als communicatie en netwerken. Dat motiveert me om mijn eigen communicatieve vaardigheden en zelfstandigheid verder te ontwikkelen."
      ],
      "geenFoto": true
    },
    {
      "id": "kijkstage",
      "titel": "Twee dagen meekijken bij Nexus Beheer",
      "datum": "14 en 15 december 2026",
      "omslag": "img/nexus/nexus-kantoor-1.jpg",
      "fotos": [
        "img/nexus/nexus-kantoor-1.jpg",
        "img/nexus/nexus-kantoor-2.jpg",
        "img/nexus/nexus-kantoor-3.jpg",
        "img/nexus/nexus-logo.png"
      ],
      "tekst": [
        "Op maandag 14 en dinsdag 15 december 2026 liep ik een tweedaagse kijkstage bij Nexus Beheer. Het kantoor werd twee jaar geleden opgericht door Gert Lommers, die al meer dan 25 jaar ervaring heeft als syndicus. Hij heeft ruime kennis van de juridische, financiële, administratieve en technische aspecten van het vak. Door met hem mee te kijken, kreeg ik een goed beeld van hoe breed het werk van een syndicus is.",
        "Op de eerste dag ging ik mee naar een schadegeval en zag ik hoe twee vochtmetingen werden uitgevoerd. Daarna was er overleg met een bewoner over het gebruik van een garageplaats als opslagruimte. Ik hielp ook documenten bezorgen bij het postkantoor en verschillende residenties. In het kantoor kreeg ik een rondleiding en uitleg over de zelf ontwikkelde programma’s die Nexus gebruikt en voortdurend aanpast.",
        "Op de tweede dag volgde ik een vergadering van de Raad van Mede-Eigendom. Ik woonde ook een gesprek bij waarin een nieuwe VME advies vroeg over het beheer en de keuze van een syndicus. Bij een ander schadegeval zag ik hoe de oorzaak en mogelijke aansprakelijkheid van waterschade worden onderzocht, zodat de juiste informatie aan de verzekeraar kan worden doorgegeven. Daarnaast ging ik mee naar een residentie voor een vochtmeting en het opnemen van watermeters. Ik kreeg ook uitleg over hoe Claude AI kan helpen bij het opstellen van bepaalde werkdocumenten en het vlotter uitvoeren van eenvoudige taken.",
        "In twee dagen zag ik hoe juridische, financiële, administratieve en technische kennis samenkomen in het dagelijkse werk. Gert Lommers’ brede ervaring en kennis maakten veel indruk op mij. Deze kijkstage heeft me veel bijgeleerd en gaf me een duidelijk beeld van wat een goede syndicus inhoudt: zorgvuldig werken, problemen analyseren en helder communiceren. Die inzichten zullen me in mijn verdere loopbaan zeker helpen."
      ],
      "bijschriften": {
        "img/nexus/nexus-kantoor-1.jpg": "De kantoorruimte van Nexus Beheer",
        "img/nexus/nexus-kantoor-2.jpg": "Vergader- en werkruimte",
        "img/nexus/nexus-kantoor-3.jpg": "Overzicht van de kantoorruimte",
        "img/nexus/nexus-logo.png": "Logo van Nexus Beheer"
      }
    }
  ],
  "contact": {
    "titel": "Contact",
    "tekst": "Wil je meer weten over mijn activiteiten of mijn kijkstage? Stuur me gerust een e-mail.",
    "email": "xander.lievens@student.hogent.be",
    "phone": "+32 73 62 82 08",
    "links": []
  }
};
