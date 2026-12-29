// ===== ADATBÁZISOK =====
// Minden adatbázis: táblák oszlopleírással (név, típus, magyarázat, kulcs) és sorokkal.
const DATASETS = {
  iskola: {
    title: "Iskola (diákok és jegyek)",
    desc: "Egy kitalált iskola diákjai és a nekik adott jegyek.",
    tables: {
      diakok: {
        cols: [
          ["id","INT","a diák egyedi azonosítója","PK"],
          ["nev","VARCHAR","a diák neve"],
          ["osztaly","VARCHAR","osztály, pl. 9.A"],
          ["nem","CHAR","F = fiú, L = lány"],
          ["szulev","INT","születési év"],
          ["varos","VARCHAR","lakóhely"],
          ["atlag","DECIMAL","tanulmányi átlag"],
          ["email","VARCHAR","e-mail cím (lehet üres, NULL)"]
        ],
        rows: [
          [1,"Kovács Anna","9.A","L",2010,"Szeged",4.5,"anna.k@suli.hu"],
          [2,"Nagy Bence","9.A","F",2010,"Makó",3.2,null],
          [3,"Szabó Csilla","9.B","L",2010,"Szeged",4.9,"csilla@suli.hu"],
          [4,"Tóth Dániel","9.B","F",2009,"Hódmezővásárhely",2.8,null],
          [5,"Horváth Eszter","10.A","L",2009,"Szentes",4.1,"eszter.h@suli.hu"],
          [6,"Kiss Ferenc","10.A","F",2009,"Szeged",3.7,"feri@suli.hu"],
          [7,"Molnár Gréta","10.B","L",2009,"Kistelek",4.7,null],
          [8,"Varga Hunor","10.B","F",2008,"Szeged",3.9,"hunor.v@suli.hu"],
          [9,"Farkas Ilona","11.A","L",2008,"Makó",4.3,"ilona@suli.hu"],
          [10,"Balogh János","11.A","F",2008,"Szeged",2.5,null],
          [11,"Papp Kata","11.A","L",2008,"Szentes",3.5,"kata.p@suli.hu"],
          [12,"Lakatos Levente","9.A","F",2010,"Szeged",4.0,"levi@suli.hu"],
          [13,"Takács Mira","9.B","L",2010,"Makó",3.8,null],
          [14,"Juhász Norbert","10.A","F",2009,"Hódmezővásárhely",4.6,"norbi@suli.hu"],
          [15,"Mészáros Olga","10.B","L",2009,"Szeged",3.3,"olga.m@suli.hu"],
          [16,"Oláh Péter","11.A","F",2007,"Kistelek",2.9,null],
          [17,"Simon Réka","9.A","L",2010,"Szentes",4.2,"reka@suli.hu"],
          [18,"Rácz Sándor","10.B","F",2008,"Szeged",3.1,"sanyi@suli.hu"],
          [19,"Fekete Tímea","11.A","L",2008,"Szeged",4.8,"timi@suli.hu"],
          [20,"Szilágyi Zoltán","9.B","F",2010,"Makó",3.6,null]
        ]
      },
      jegyek: {
        cols: [
          ["id","INT","a jegy azonosítója","PK"],
          ["diakid","INT","melyik diák kapta","FK:diakok.id"],
          ["tantargy","VARCHAR","tantárgy neve"],
          ["jegy","INT","osztályzat 1–5"],
          ["honap","INT","a hónap sorszáma"]
        ],
        rows: [] // lent generáljuk
      }
    }
  },
  konyvtar: {
    title: "Könyvtár (könyvek, olvasók, kölcsönzések)",
    desc: "Egy városi könyvtár nyilvántartása. A kölcsönzés tábla köti össze a könyveket és az olvasókat (N:M kapcsolat).",
    tables: {
      konyvek: {
        cols: [
          ["id","INT","a könyv azonosítója","PK"],
          ["cim","VARCHAR","a könyv címe"],
          ["szerzo","VARCHAR","szerző"],
          ["kiadev","INT","első megjelenés éve"],
          ["mufaj","VARCHAR","műfaj"],
          ["oldalszam","INT","oldalak száma"],
          ["ar","INT","ár forintban"]
        ],
        rows: [
          [1,"Egri csillagok","Gárdonyi Géza",1899,"regény",560,3990],
          [2,"A Pál utcai fiúk","Molnár Ferenc",1907,"ifjúsági",220,2490],
          [3,"Légy jó mindhalálig","Móricz Zsigmond",1920,"regény",340,2990],
          [4,"Az arany ember","Jókai Mór",1872,"regény",610,4290],
          [5,"A kőszívű ember fiai","Jókai Mór",1869,"regény",720,4590],
          [6,"Abigél","Szabó Magda",1970,"ifjúsági",420,3490],
          [7,"Az ajtó","Szabó Magda",1987,"regény",280,3290],
          [8,"Tüskevár","Fekete István",1957,"ifjúsági",380,2890],
          [9,"Vuk","Fekete István",1965,"ifjúsági",160,1990],
          [10,"Rozsdatemető","Fejes Endre",1962,"regény",300,2790],
          [11,"Sorstalanság","Kertész Imre",1975,"regény",330,3690],
          [12,"Iskola a határon","Ottlik Géza",1959,"regény",450,3890],
          [13,"A Gyűrűk Ura","J. R. R. Tolkien",1954,"fantasy",1200,8990],
          [14,"A hobbit","J. R. R. Tolkien",1937,"fantasy",310,3590],
          [15,"Harry Potter és a bölcsek köve","J. K. Rowling",1997,"fantasy",350,4190],
          [16,"Programozás Pythonban","Kiss Ádám",2021,"szakkönyv",410,6490],
          [17,"Adatbázisok alapjai","Tóth Béla",2019,"szakkönyv",290,5490]
        ]
      },
      olvasok: {
        cols: [
          ["id","INT","az olvasó azonosítója","PK"],
          ["nev","VARCHAR","az olvasó neve"],
          ["varos","VARCHAR","lakóhely"],
          ["szulev","INT","születési év"]
        ],
        rows: [
          [1,"Bíró Ádám","Szeged",2007],[2,"Csonka Bea","Makó",2008],[3,"Dobos Csaba","Szeged",1985],
          [4,"Erdős Dóra","Szentes",1992],[5,"Fazekas Emil","Szeged",2009],[6,"Gál Flóra","Hódmezővásárhely",1978],
          [7,"Hegedűs Gábor","Makó",2006],[8,"Illés Hanna","Szeged",2010],[9,"Jakab István","Kistelek",1960],
          [10,"Kocsis Judit","Szentes",2001]
        ]
      },
      kolcsonzes: {
        cols: [
          ["id","INT","a kölcsönzés azonosítója","PK"],
          ["konyvid","INT","melyik könyv","FK:konyvek.id"],
          ["olvasoid","INT","ki vitte ki","FK:olvasok.id"],
          ["honap","INT","a kölcsönzés hónapja (9–11)"],
          ["napok","INT","hány napig volt kint"]
        ],
        rows: [
          [1,1,1,9,14],[2,2,1,9,7],[3,6,2,9,21],[4,13,3,9,30],[5,15,5,9,10],[6,8,5,10,12],
          [7,9,8,10,5],[8,15,8,10,9],[9,1,4,10,20],[10,11,6,10,18],[11,3,7,10,15],[12,13,10,10,28],
          [13,14,3,10,11],[14,2,2,11,6],[15,15,1,11,13],[16,4,6,11,25],[17,5,6,11,27],[18,12,4,11,16],
          [19,6,10,11,19],[20,16,7,11,22],[21,9,5,11,4],[22,15,10,11,8],[23,7,4,11,17],[24,14,8,11,10],[25,2,5,11,3]
        ]
      }
    }
  },
  mozi: {
    title: "Mozi (filmek és rendezők) – középszintű próbaérettségi",
    desc: "Filmek és rendezőik. A nézőszám kitalált adat (ezer fő).",
    tables: {
      rendezok: {
        cols: [
          ["id","INT","a rendező azonosítója","PK"],
          ["nev","VARCHAR","a rendező neve"],
          ["orszag","VARCHAR","származási ország"],
          ["szulev","INT","születési év"]
        ],
        rows: [
          [1,"Fábri Zoltán","Magyarország",1917],[2,"Steven Spielberg","USA",1946],
          [3,"Christopher Nolan","Egyesült Királyság",1970],[4,"Enyedi Ildikó","Magyarország",1955],
          [5,"Hayao Miyazaki","Japán",1941],[6,"Greta Gerwig","USA",1983],[7,"Mundruczó Kornél","Magyarország",1975]
        ]
      },
      filmek: {
        cols: [
          ["id","INT","a film azonosítója","PK"],
          ["cim","VARCHAR","magyar cím"],
          ["ev","INT","bemutató éve"],
          ["mufaj","VARCHAR","műfaj"],
          ["hossz","INT","játékidő percben"],
          ["nezoszam","INT","nézőszám ezer főben (kitalált)"],
          ["rendezoid","INT","a rendező","FK:rendezok.id"]
        ],
        rows: [
          [1,"Körhinta",1956,"dráma",90,520,1],[2,"Az ötödik pecsét",1976,"dráma",111,310,1],
          [3,"Jurassic Park",1993,"kaland",127,890,2],[4,"E.T.",1982,"sci-fi",115,760,2],
          [5,"Cápa",1975,"thriller",124,640,2],[6,"Eredet",2010,"sci-fi",148,410,3],
          [7,"Csillagok között",2014,"sci-fi",169,450,3],[8,"Oppenheimer",2023,"dráma",180,380,3],
          [9,"Testről és lélekről",2017,"dráma",116,95,4],[10,"Az én XX. századom",1989,"vígjáték",102,60,4],
          [11,"Chihiro Szellemországban",2001,"animáció",125,210,5],[12,"A vándorló palota",2004,"animáció",119,180,5],
          [13,"Barbie",2023,"vígjáték",114,330,6],[14,"Kisasszonyok",2019,"dráma",135,120,6],
          [15,"Fehér isten",2014,"dráma",121,75,7],[16,"Pieces of a Woman",2020,"dráma",126,40,7]
        ]
      }
    }
  },
  verseny: {
    title: "Futóverseny – emelt szintű próbaérettségi",
    desc: "Futók, versenyek és eredmények. Az idő percben értendő. Az egyesulet mező üres (NULL), ha a futó egyéni indulóként versenyez.",
    tables: {
      futok: {
        cols: [
          ["id","INT","a futó azonosítója","PK"],
          ["nev","VARCHAR","a futó neve"],
          ["nem","CHAR","F = férfi, N = nő"],
          ["szulev","INT","születési év"],
          ["egyesulet","VARCHAR","egyesület (NULL = egyéni)"]
        ],
        rows: [
          [1,"Albert Ákos","F",1995,"SZEAC"],[2,"Bodnár Bianka","N",1998,"Tisza SE"],[3,"Cseh Csongor","F",1988,"Makói Futók"],
          [4,"Deák Dalma","N",2001,"SZEAC"],[5,"Elek Endre","F",1979,null],[6,"Fodor Fanni","N",1990,"Makói Futók"],
          [7,"Gulyás Gergő","F",2003,"Tisza SE"],[8,"Halász Henrietta","N",1985,null],[9,"Illyés Imre","F",1999,"SZEAC"],
          [10,"Jónás Júlia","N",2004,"Tisza SE"],[11,"Kardos Kristóf","F",1992,"Makói Futók"],[12,"Lengyel Laura","N",1996,"SZEAC"]
        ]
      },
      versenyek: {
        cols: [
          ["id","INT","a verseny azonosítója","PK"],
          ["nev","VARCHAR","a verseny neve"],
          ["varos","VARCHAR","helyszín"],
          ["ev","INT","év"],
          ["tav","INT","táv km-ben"]
        ],
        rows: [
          [1,"Tisza-parti futás","Szeged",2023,10],[2,"Hagymafesztivál futam","Makó",2023,5],
          [3,"Szegedi félmaraton","Szeged",2024,21],[4,"Tisza-parti futás","Szeged",2024,10],[5,"Csongrádi kör","Csongrád",2024,15]
        ]
      },
      eredmenyek: {
        cols: [
          ["id","INT","az eredmény azonosítója","PK"],
          ["futoid","INT","a futó","FK:futok.id"],
          ["versenyid","INT","a verseny","FK:versenyek.id"],
          ["ido","DECIMAL","idő percben"],
          ["helyezes","INT","helyezés az adott versenyen"]
        ],
        rows: [] // lent generáljuk
      }
    }
  }
};

// --- jegyek generálása (determinisztikus) ---
(function(){
  const t = ["matematika","informatika","történelem","angol"];
  const rows = []; let id = 1;
  for (let i = 1; i <= 20; i++) {
    if (i === 16 || i === 20) continue;          // nekik nincs jegyük (LEFT JOIN feladatokhoz)
    rows.push([id++, i, t[i % 4], (i * 7) % 5 + 1, 9]);
    rows.push([id++, i, t[(i + 1) % 4], (i * 3 + 2) % 5 + 1, 10]);
    if (i % 3 === 0) rows.push([id++, i, t[(i + 2) % 4], (i + 4) % 5 + 1, 11]);
  }
  DATASETS.iskola.tables.jegyek.rows = rows;
})();

// --- eredmények generálása: helyezés az idő alapján ---
(function(){
  const raw = {
    1: [[1,41.5],[2,48.2],[3,44.0],[4,52.9],[6,50.1],[7,39.8],[9,43.1]],
    2: [[3,21.4],[5,24.9],[6,23.8],[8,27.5],[10,22.6],[11,20.3]],
    3: [[1,92.4],[3,96.1],[5,118.0],[7,88.7],[9,94.2],[11,99.5],[12,105.3]],
    4: [[1,40.9],[2,47.1],[4,49.8],[7,38.6],[9,42.7],[10,51.5],[12,46.3]],
    5: [[3,66.2],[6,74.5],[7,59.9],[11,68.8]]
  };
  // Halász Henrietta (8) a 2. versenyen indult volna — de ő egyéni, töröljük, hogy legyen "sosem indult" futó
  raw[2] = raw[2].filter(r => r[0] !== 8);
  const rows = []; let id = 1;
  for (const v of [1,2,3,4,5]) {
    const sorted = raw[v].slice().sort((a,b) => a[1]-b[1]);
    for (const [f, ido] of raw[v]) rows.push([id++, f, v, ido, sorted.findIndex(x => x[0]===f) + 1]);
  }
  DATASETS.verseny.tables.eredmenyek.rows = rows;
})();
