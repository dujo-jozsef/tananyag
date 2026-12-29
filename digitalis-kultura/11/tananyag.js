window.TANANYAG = {
 "ev": 11,
 "cim": "Digitális kultúra 11. évfolyam",
 "leiras": "Nagy dokumentumok, SQL valódi adatokon, titkosítás és objektumok Pythonban. Olvasd el, próbáld ki, oldd meg!",
 "fejezetek": [
  {
   "cim": "Szövegszerkesztés csapatban",
   "leckek": [
    {
     "id": "nagydokumentumoksablonok7-10",
     "cim": "Nagy dokumentumok, sablonok",
     "o": "7–10",
     "cel": [
      "sablonból indulsz, stílusokkal és szakaszokkal dolgozol",
      "ábrafeliratot, ábrajegyzéket és automatikus hivatkozást készítesz"
     ],
     "b": [
      {
       "t": "p",
       "s": "Egy 30 oldalas projektmunkánál nem a gépelés a nehéz, hanem az, hogy a 20. változtatás után is egységes maradjon."
      },
      {
       "t": "p",
       "s": "**Sablon** (`.dotx`): előre beállított dokumentum stílusokkal, élőfejjel, akár kitöltendő mezőkkel. Ha megnyitod, **új** dokumentum jön létre belőle, az eredeti sértetlen marad."
      },
      {
       "t": "h",
       "s": "Stílus módosítása kétféleképpen"
      },
      {
       "t": "ul",
       "s": [
        "**Szerkesztéssel:** jobb gomb a stíluson > Módosítás.",
        "**Mintából:** formázz meg egy bekezdést, majd jobb gomb a stíluson > Frissítés a kijelölésnek megfelelően."
       ]
      },
      {
       "t": "h",
       "s": "Szakasz"
      },
      {
       "t": "p",
       "s": "A **szakasztörés** után más lehet a tájolás, a margó, az élőfej és az oldalszámozás. Így kerülhet egy fekvő táblázat az álló oldalak közé."
      },
      {
       "t": "h",
       "s": "Automatikus elemek"
      },
      {
       "t": "tab",
       "s": [
        [
         "Elem",
         "Miért nem kézzel?"
        ],
        [
         "képaláírás (Felirat beszúrása)",
         "magától számozódik"
        ],
        [
         "ábrajegyzék",
         "a feliratokból készül"
        ],
        [
         "kereszthivatkozás („lásd 3. ábra”)",
         "követi a sorszám változását"
        ],
        [
         "tartalomjegyzék",
         "frissíthető"
        ]
       ]
      },
      {
       "t": "hiba",
       "s": "Az élőfej új szakaszban alapból **csatolva** van az előzőhöz. Ha csak itt szeretnél mást, előbb kapcsold ki a „Csatolás az előzőhöz” gombot!"
      }
     ],
     "gy": [
      {
       "f": "Az ideg_alap.docx fájlban az élőfej páros oldalon balra, páratlanon jobbra írja: „Az idegsejtek”, az első oldalon semmi. Mit állítasz be?",
       "m": [
        {
         "t": "p",
         "s": "Élőfej: „Első oldal eltérő” és „Páros és páratlan eltérő” be. A páros élőfej balra, a páratlan jobbra zárt, mindkettő alsó szegéllyel."
        }
       ]
      },
      {
       "f": "A 12. oldalon egy széles táblázat van. Hogyan lesz csak az az oldal fekvő?",
       "m": [
        {
         "t": "p",
         "s": "Elé és mögé „Szakasztörés, következő oldal”, majd a középső szakasz tájolása: fekvő."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi történik, ha dupla kattintással megnyitsz egy .dotx sablont?",
       "v": [
        "új dokumentum jön létre belőle",
        "a sablon módosul",
        "pdf lesz belőle",
        "csak olvasható marad"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi kell ahhoz, hogy egyetlen oldal legyen fekvő?",
       "v": [
        "szakasztörés",
        "oldaltörés",
        "hasáb",
        "lábjegyzet"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a kereszthivatkozás előnye?",
       "v": [
        "követi a számozás változását",
        "kisebb a fájl",
        "kék színű",
        "titkosít"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "sablon",
       "m": "új dokumentumok mintájául szolgáló, előre beállított fájl"
      },
      {
       "f": "szakasz",
       "m": "a dokumentum önálló oldalbeállítású része"
      },
      {
       "f": "kereszthivatkozás",
       "m": "a dokumentum más részére mutató, automatikusan frissülő utalás"
      }
     ]
    },
    {
     "id": "korrektrasszehasonltsonl11-20",
     "cim": "Korrektúra, összehasonlítás, online szerkesztés",
     "o": "11–20",
     "cel": [
      "követed a változtatásokat, elfogadod vagy elveted őket",
      "összehasonlítasz két változatot",
      "online, csapatban szerkesztesz"
     ],
     "b": [
      {
       "t": "p",
       "s": "Több szem többet lát. A **korrektúra** (Véleményezés > Változások követése) minden módosítást megjelöl: ki, mikor, mit írt át. Az eredeti szöveg nem vész el, a szerző dönt."
      },
      {
       "t": "tab",
       "s": [
        [
         "Eszköz",
         "Mikor?"
        ],
        [
         "változások követése",
         "konkrét javítás: elütés, szórend"
        ],
        [
         "megjegyzés",
         "összetett tanács: „Ide kellene egy példa.”"
        ],
        [
         "összehasonlítás",
         "ha elfelejtették bekapcsolni a követést"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Megjelenítés"
      },
      {
       "t": "p",
       "s": "**Egyszerű korrektúra:** csak jelzi, hol történt valami. **Minden korrektúra:** minden látszik. **Eredeti:** mintha semmit sem fogadnál el."
      },
      {
       "t": "h",
       "s": "Összehasonlítás"
      },
      {
       "t": "p",
       "s": "Véleményezés > Összehasonlítás. Megadod a régi és az új fájlt, a program egy harmadikban mutatja az eltéréseket."
      },
      {
       "t": "h",
       "s": "Online szerkesztés"
      },
      {
       "t": "p",
       "s": "Egyszerre írtok, látjátok egymás kurzorát, nincs „végleges_v3_tényleg.docx”. A böngészős változat kevesebbet tud, mint az asztali: a bonyolult formázás a végén, egy embernél történjen."
      },
      {
       "t": "tipp",
       "s": "Beadás előtt fogadd el vagy vesd el az összes változtatást, és töröld a megjegyzéseket! Különben a címzett a piszkozatodat is látja."
      }
     ],
     "gy": [
      {
       "f": "Hasonlítsd össze az erzekeles_ver1.docx és az erzekeles_ver2.docx fájlt! Mi a teendők sorrendje?",
       "m": [
        {
         "t": "p",
         "s": "Véleményezés > Összehasonlítás > eredeti: ver1, módosított: ver2. A véleményezési ablaktáblán egyenként végigmész: ami jó, elfogadod, ami nem, elveted. Mented új néven."
        }
       ]
      },
      {
       "f": "Írj jó megjegyzést egy túl hosszú bekezdéshez!",
       "m": [
        {
         "t": "p",
         "s": "„A bekezdés két témáról szól: a receptorokról és az ingerületről. Javaslom, vágd ketté az »Az ingerület…« mondatnál.” Pontos hely, ok és javaslat."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi történik az eredeti szöveggel a változások követésekor?",
       "v": [
        "megmarad, amíg a szerző nem dönt",
        "azonnal törlődik",
        "pdf-be kerül",
        "lábjegyzet lesz"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mikor kell az összehasonlítás?",
       "v": [
        "ha nem volt bekapcsolva a követés",
        "minden mentéskor",
        "ha nincs internet",
        "ha a fájl pdf"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Összetett tanácsot hová írsz?",
       "v": [
        "megjegyzésbe",
        "a szöveg közé",
        "az élőfejbe",
        "a fájlnévbe"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "korrektúra",
       "m": "a szöveg ellenőrzése és javítása, a módosítások jelölésével"
      },
      {
       "f": "változások követése",
       "m": "a módosításokat jelölő, elfogadható vagy elvethető funkció"
      }
     ]
    }
   ]
  },
  {
   "cim": "Táblázatkezelés",
   "leckek": [
    {
     "id": "szmformtumdtumszveg21-28",
     "cim": "Számformátum, dátum, szöveg",
     "o": "21–28",
     "cel": [
      "egyéni számformátumot készítesz",
      "dátumból évet, napnevet, időtartamot számolsz",
      "szöveget tisztítasz és darabolsz"
     ],
     "b": [
      {
       "t": "p",
       "s": "A cellában szám, szöveg, logikai érték vagy hiba lehet. A megjelenés és az érték külön dolog: a Ctrl + . (pont) billentyűvel egyes programokban a képletek is láthatóvá válnak, Excelben a Képletek > Képletek megjelenítése a biztos út."
      },
      {
       "t": "tab",
       "s": [
        [
         "Hiba",
         "Oka"
        ],
        [
         "#ZÉRÓOSZTÓ!",
         "nullával osztás"
        ],
        [
         "#NÉV?",
         "elgépelt függvénynév, hiányzó idézőjel"
        ],
        [
         "#ÉRTÉK!",
         "rossz típus, például szöveggel számolsz"
        ],
        [
         "#HIÁNYZIK",
         "a keresés nem talált"
        ],
        [
         "#HIV!",
         "törölt cellára hivatkozol"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Egyéni számformátum"
      },
      {
       "t": "p",
       "s": "A `0\" W\"` formátum a 254 értéket „254 W”-nak mutatja, de szám marad. `0,00\" Ft/kWh\"`, `# ##0\" fő\"`: a szöveget idézőjelbe tesszük."
      },
      {
       "t": "hiba",
       "s": "Ha beírod, hogy „254 W”, az szöveg, és nem lehet vele számolni."
      },
      {
       "t": "h",
       "s": "Dátum: a taborok.txt példája"
      },
      {
       "t": "tab",
       "s": [
        [
         "Feladat",
         "Képlet"
        ],
        [
         "napok száma a kezdő- és zárónappal együtt",
         "`=G2-E2+1`"
        ],
        [
         "a nap neve",
         "`=SZÖVEG(E2;\"nnnn\")`"
        ],
        [
         "év, hónap, nap",
         "`=ÉV(E2)`, `=HÓNAP(E2)`, `=NAP(E2)`"
        ],
        [
         "mai dátum",
         "`=MA()`"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Szöveg"
      },
      {
       "t": "tab",
       "s": [
        [
         "Függvény",
         "Mit csinál?"
        ],
        [
         "`=KIMETSZ(A2)`",
         "leszedi a fölösleges szóközöket"
        ],
        [
         "`=KISBETŰ(A2)`, `=NAGYBETŰS(A2)`, `=TNÉV(A2)`",
         "kis-, nagybetű, Szókezdő Nagybetű"
        ],
        [
         "`=HOSSZ(A2)`",
         "karakterek száma"
        ],
        [
         "`=BAL(A2;SZÖVEG.KERES(\" \";A2)-1)`",
         "vezetéknév"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Egy oszlopba került adat szétválasztása: Adatok > Szövegből oszlopok."
      },
      {
       "t": "h",
       "s": "Gyakorlótáblázat"
      },
      {
       "t": "racs",
       "s": "taborok"
      }
     ],
     "gy": [
      {
       "f": "Miért van a napok számánál +1? Példa: június 17–19.",
       "m": [
        {
         "t": "p",
         "s": "19 − 17 = 2, de a tábor 3 napos: 17, 18, 19. Mindkét szélső napot számoljuk."
        }
       ]
      },
      {
       "f": "Írj képletet az A2-ben lévő teljes névből az utónévre (egy szóköz van benne)!",
       "m": [
        {
         "t": "p",
         "s": "`=KÖZÉP(A2;SZÖVEG.KERES(\" \";A2)+1;100)` vagy `=JOBB(A2;HOSSZ(A2)-SZÖVEG.KERES(\" \";A2))`."
        }
       ]
      },
      {
       "f": "Vásárláskor annyi százalék kedvezmény jár, ahányadik hónapban születtél, ha többet költöttél, mint a születési éved. Képlet?",
       "m": [
        {
         "t": "p",
         "s": "Vásárlás: A2, születési dátum: B2. `=HA(ÉS(B2<>\"\";A2>ÉV(B2));A2*HÓNAP(B2)/100;\"\")`"
        }
       ]
      }
     ],
     "k": [
      {
       "t": "be",
       "k": "Írj képletet: az A2 cella szövegének fölösleges szóközeit szedje le!",
       "v": [
        "=KIMETSZ(A2)"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a „254 W” begépelésének baja?",
       "v": [
        "szöveg lesz, nem számolható",
        "túl hosszú",
        "hibaüzenetet ad",
        "kerekít"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent a #HIÁNYZIK?",
       "v": [
        "a keresés nem talált",
        "nullával osztottál",
        "törölted a cellát",
        "elírtad a függvényt"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad az =ÉV(E2)?",
       "v": [
        "a dátum évszámát számként",
        "a mai évet",
        "az eltelt éveket",
        "a nap nevét"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "egyéni számformátum",
       "m": "saját szabállyal, például mértékegységgel megadott megjelenítés"
      },
      {
       "f": "KIMETSZ",
       "m": "a szöveg fölösleges szóközeit eltávolító függvény"
      }
     ]
    },
    {
     "id": "diagramfizikamatematika29-35",
     "cim": "Diagram, fizika, matematika",
     "o": "29–35",
     "cel": [
      "a cél szerint választasz diagramot",
      "feltételes átlagot, maximumot számolsz",
      "szögfüggvényeket használsz"
     ],
     "b": [
      {
       "t": "p",
       "s": "A korfa két, háttal álló sávdiagram; az árfolyam sok pontból álló vonaldiagram. Arra figyelj, hogy az árfolyamnál a tengely nem 0-ról indul: ez itt megengedett, de jelöld!"
      },
      {
       "t": "h",
       "s": "Lépcsőfutás"
      },
      {
       "t": "p",
       "s": "A lépcsőfutó teljesítménye: P = m·g·h / t (tömeg · 9,81 · magasság / idő). A lepcsofutas.xlsx fájlban h = 14,82 m, a D1 cella a g, az F1 a h:"
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "=C3*$D$1*$F$1/D3"
      },
      {
       "t": "p",
       "s": "Lóerőben: osztva 746-tal. (1 LE ≈ 746 W az angolszász lóerő; a metrikus 735,5 W.)"
      },
      {
       "t": "tab",
       "s": [
        [
         "Kérdés",
         "Képlet"
        ],
        [
         "hány fiú futott?",
         "`=DARABTELI(B3:B32;\"F\")`"
        ],
        [
         "fiúk átlagideje",
         "`=ÁTLAGHA(B3:B32;\"F\";D3:D32)`"
        ],
        [
         "legjobb fiú teljesítmény",
         "`=MAXHA(E3:E32;B3:B32;\"F\")`"
        ],
        [
         "kié?",
         "`=INDEX(A3:A32;HOL.VAN(L3;E3:E32;0))`"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Derékszögű háromszög"
      },
      {
       "t": "p",
       "s": "A táblázatkezelő szögfüggvényei **radiánban** dolgoznak!"
      },
      {
       "t": "tab",
       "s": [
        [
         "Mit keresel?",
         "Képlet"
        ],
        [
         "átfogó",
         "`=GYÖK(A2^2+B2^2)`"
        ],
        [
         "befogó a szögből",
         "`=C3*SIN(RADIÁN(D3))`"
        ],
        [
         "szög a két befogóból",
         "`=FOK(ARCTAN(A5/B5))`"
        ]
       ]
      },
      {
       "t": "hiba",
       "s": "`=SIN(30)` nem 0,5, hanem −0,988, mert 30 radiánt jelent. Helyesen: `=SIN(RADIÁN(30))`."
      },
      {
       "t": "h",
       "s": "Gyakorlótáblázat"
      },
      {
       "t": "racs",
       "s": "lepcso"
      },
      {
       "t": "racs",
       "s": "haromszog"
      }
     ],
     "gy": [
      {
       "f": "A lepcsofutas.xlsx alapján ki érte el a legnagyobb teljesítményt, és mennyit?",
       "m": [
        {
         "t": "p",
         "s": "**Tibor**, 84 kg, 48 s: 84 · 9,81 · 14,82 / 48 ≈ **254 W**."
        }
       ]
      },
      {
       "f": "Ugyanitt mennyi a fiúk és a lányok átlagideje?",
       "m": [
        {
         "t": "p",
         "s": "15 fiú átlaga kb. **53,1 s**, 15 lányé kb. **55,5 s**."
        }
       ]
      },
      {
       "f": "A derékszögű háromszög befogói 5 és 12. Mennyi az átfogó és az 5-tel szemközti szög?",
       "m": [
        {
         "t": "p",
         "s": "√(25 + 144) = **13**; arctg(5/12) ≈ **22,6°**."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "be",
       "k": "Írj képletet, amely az A1-ben fokban megadott szög szinuszát adja!",
       "v": [
        "=SIN(RADIÁN(A1))"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért kell a RADIÁN függvény?",
       "v": [
        "a szögfüggvények radiánt várnak",
        "kerekítés miatt",
        "hogy fokot írjon ki",
        "gyorsabb lesz"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit tesz az ÁTLAGHA?",
       "v": [
        "a feltételnek megfelelők átlagát adja",
        "feltétel nélkül átlagol",
        "megszámol",
        "a legnagyobbat adja"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik diagram való napi árfolyamhoz?",
       "v": [
        "vonal",
        "kör",
        "sugár",
        "korfa"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "radián",
       "m": "a szög ívhosszal mért egysége; 180° = π radián"
      },
      {
       "f": "ÁTLAGHA",
       "m": "feltételnek megfelelő értékek átlaga"
      }
     ]
    },
    {
     "id": "pnzgyekkamathitelmegtaka36-37",
     "cim": "Pénzügyek: kamat, hitel, megtakarítás",
     "o": "36–37",
     "cel": [
      "kiszámolod a kamatos kamatot",
      "RÉSZLET és JBÉ függvényt használsz"
     ],
     "b": [
      {
       "t": "p",
       "s": "A **kamat** a pénz bérleti díja. Kamatos kamatnál a kamat is kamatozik, ezért a pénz nem egyenesen, hanem egyre gyorsabban nő."
      },
      {
       "t": "abra",
       "s": "kamat"
      },
      {
       "t": "h",
       "s": "Sávos betét"
      },
      {
       "t": "p",
       "s": "100 000 Ft, az első évben 4%, aztán évente 0,5 százalékponttal több. Soronként: kamat = tőke · kamatláb, új tőke = tőke + kamat. Öt év múlva **127 614 Ft**. Fix kamatnál egy lépés: tőke · (1 + p)ⁿ."
      },
      {
       "t": "h",
       "s": "Hitel"
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "=RÉSZLET(kamatláb;időszakok száma;hitel összege)"
      },
      {
       "t": "p",
       "s": "10 millió Ft, 4%, 20 év, évi törlesztés: `=RÉSZLET(4%;20;10000000)` ≈ −735 818 Ft. A negatív előjel azt jelenti: te fizeted. Összesen kb. **14,7 millió** Ft-ot adsz vissza."
      },
      {
       "t": "p",
       "s": "Havi törlesztésnél mindent hónapra kell átírni: `=RÉSZLET(4%/12;20*12;10000000)`."
      },
      {
       "t": "h",
       "s": "Megtakarítás"
      },
      {
       "t": "p",
       "s": "`=JBÉ(kamatláb;időszakok;befizetés)`: mennyi lesz a rendszeres befizetésből."
      },
      {
       "t": "tipp",
       "s": "Hitelnél a **THM**-et hasonlítsd össze, ne a kamatot! A THM a díjakat is tartalmazza."
      },
      {
       "t": "hiba",
       "s": "Az éves kamatot havi részletek számával keverni a leggyakoribb hiba. A kamat és az időszak egysége mindig egyezzen!"
      },
      {
       "t": "h",
       "s": "Gyakorlótáblázat"
      },
      {
       "t": "racs",
       "s": "penzugy"
      }
     ],
     "gy": [
      {
       "f": "Hány év alatt duplázódik meg a pénz 6%-os kamatos kamattal? Nézd meg Pythonnal!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "pénz = 100000\név = 0\nwhile pénz < 200000:\n    pénz *= 1.06\n    év += 1\nprint(év, 'év,', round(pénz), 'Ft')"
        },
        {
         "t": "p",
         "s": "Ökölszabály: 72 / kamat = 72 / 6 = 12 év."
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           12
          ]
         }
        ],
        "n": "100 000 Ft-tal számolj, és írd ki az évek számát!"
       }
      },
      {
       "f": "Miért fizet többet összesen, aki hosszabb időre vesz fel hitelt, bár kisebb a havi részlete?",
       "m": [
        {
         "t": "p",
         "s": "Mert tovább használja a bank pénzét, több időszakban fizet kamatot a még fennálló tartozás után."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mit jelent a RÉSZLET negatív eredménye?",
       "v": [
        "te fizeted ki",
        "hibás a képlet",
        "a bank fizet neked",
        "lejárt a hitel"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Havi törlesztésnél mi a kamatláb paraméter 6% éves kamatnál?",
       "v": [
        "6%/12",
        "6%",
        "6%*12",
        "12%"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mitől kamatos a kamat?",
       "v": [
        "a jóváírt kamat is kamatozik",
        "minden hónapban csökken",
        "fix összeg",
        "a bank kétszer számolja"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "1000 Ft, évi 10%, 2 év kamatos kamattal. Hány forint lesz?",
       "v": [
        "1210",
        "1210 Ft"
       ],
       "m": "1000 · 1,1 · 1,1."
      }
     ],
     "sz": [
      {
       "f": "kamatos kamat",
       "m": "a korábbi kamatok is kamatoznak"
      },
      {
       "f": "THM",
       "m": "teljes hiteldíjmutató: a hitel összes költsége évi százalékban"
      }
     ]
    },
    {
     "id": "nagyadathalmazokrendezss38-46",
     "cim": "Nagy adathalmazok: rendezés, szűrés, kiemelés",
     "o": "38–46",
     "cel": [
      "több szinten rendezel",
      "automatikus és irányított szűrőt használsz",
      "képlettel adsz meg feltételes formázást"
     ],
     "b": [
      {
       "t": "p",
       "s": "A felveteli.xlsx 150 jelentkező adatát tartalmazza. Ez egy képernyőn már áttekinthetetlen, ezért kell a rendezés és a szűrés."
      },
      {
       "t": "h",
       "s": "Rendezés"
      },
      {
       "t": "p",
       "s": "Felvételi rangsor: 1. szint tagozat, 2. összpontszám csökkenő, 3. szóbeli csökkenő (holtversenynél)."
      },
      {
       "t": "h",
       "s": "Szűrés"
      },
      {
       "t": "p",
       "s": "**Autoszűrő:** egy oszlopon belül VAGY, oszlopok között **ÉS**. Bonyolultabb feltételhez **irányított szűrő** kell feltételtáblával:"
      },
      {
       "t": "tab",
       "s": [
        [
         "Tagozat",
         "Matematika",
         "Magyar"
        ],
        [
         "reál",
         "<30",
         ""
        ],
        [
         "humán",
         "",
         "<30"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Egy **soron belül ÉS**, a **sorok között VAGY** kapcsolat van. Itt tehát: (reál ÉS matek < 30) VAGY (humán ÉS magyar < 30)."
      },
      {
       "t": "h",
       "s": "Kiemelés képlettel"
      },
      {
       "t": "p",
       "s": "Feltételes formázás > Új szabály > Képlettel. A képletet a kijelölés **első cellájára** írd, a megfelelő `$` jellel:"
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "=VAGY(E2=\"francia\";E2=\"olasz\";E2=\"spanyol\")\n=$D2=\"humán\""
      },
      {
       "t": "p",
       "s": "A `$D2` oszlopa rögzített, így az egész sor színezhető."
      },
      {
       "t": "tipp",
       "s": "Beszúrás > Táblázat (Ctrl + T) után a tartomány magától bővül, van szűrője és összegsora."
      }
     ],
     "gy": [
      {
       "f": "Hány humán tagozatos írt legalább 40 pontos magyart?",
       "m": [
        {
         "t": "p",
         "s": "Autoszűrő: Tagozat = humán, Magyar ≥ 40 → **22** tanuló."
        }
       ]
      },
      {
       "f": "Hányan kapnak felzárkóztatást a fenti feltételtáblával?",
       "m": [
        {
         "t": "p",
         "s": "**4** tanuló."
        }
       ]
      },
      {
       "f": "Emeld ki a teljes sorát annak, akinek az összpontszáma (J oszlop) legalább 110!",
       "m": [
        {
         "t": "p",
         "s": "Jelöld ki az A2:J151 tartományt, képlet: `=$J2>=110`, majd kitöltőszín."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Irányított szűrőnél két külön sorba írt feltétel között mi a kapcsolat?",
       "v": [
        "VAGY",
        "ÉS",
        "NEM",
        "semmi"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért kell a $ a `$D2` képletben?",
       "v": [
        "minden oszlop a D-t vizsgálja",
        "hogy a sor ne változzon",
        "mert pénz",
        "hogy gyorsabb legyen"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi történik a szűréssel elrejtett sorokkal?",
       "v": [
        "megmaradnak, csak nem látszanak",
        "törlődnek",
        "a tábla végére kerülnek",
        "nullává válnak"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "irányított szűrő",
       "m": "külön feltételtáblával megadott szűrés"
      },
      {
       "f": "autoszűrő",
       "m": "az oszlopfejlécek legördülő listáival végzett szűrés"
      }
     ]
    },
    {
     "id": "rszsszegkimutatsfelttele47-52",
     "cim": "Részösszeg, kimutatás, feltételes számítás",
     "o": "47–52",
     "cel": [
      "kimutatást készítesz több szempont szerint",
      "több feltétellel számolsz"
     ],
     "b": [
      {
       "t": "h",
       "s": "Részösszeg"
      },
      {
       "t": "p",
       "s": "Előbb **rendezz** a csoportosító oszlop szerint, aztán Adatok > Részösszeg. Csoportonként ad összeget, átlagot, darabot."
      },
      {
       "t": "h",
       "s": "Kimutatás (pivot)"
      },
      {
       "t": "p",
       "s": "A kimutatás rendezés nélkül, húzással csoportosít: sorok, oszlopok, értékek, szűrők. A felvételi adatok átlaga:"
      },
      {
       "t": "tab",
       "s": [
        [
         "Tagozat",
         "Fő",
         "Matematika",
         "Magyar"
        ],
        [
         "általános",
         "67",
         "37,9",
         "40,3"
        ],
        [
         "humán",
         "38",
         "36,1",
         "40,4"
        ],
        [
         "reál",
         "45",
         "41,1",
         "34,2"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Látszik: a reálosok matekból, a humánosok magyarból jobbak."
      },
      {
       "t": "hiba",
       "s": "A kimutatás nem frissül magától! Ha változott az adat: jobb gomb > Frissítés."
      },
      {
       "t": "h",
       "s": "Több feltétel"
      },
      {
       "t": "tab",
       "s": [
        [
         "Képlet",
         "Mit ad?"
        ],
        [
         "`=DARABHATÖBB(D2:D151;\"humán\";C2:C151;\"L\")`",
         "humán tagozatos lányok"
        ],
        [
         "`=SZUMHATÖBB(J2:J151;D2:D151;\"reál\";C2:C151;\"F\")`",
         "reálos fiúk összpontjai"
        ],
        [
         "`=ÁTLAGHATÖBB(...)`",
         "ugyanígy átlag"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A SZUMHATÖBB-nél az összegzendő tartomány az **első**, a SZUMHA-nál az utolsó!"
      },
      {
       "t": "h",
       "s": "Adatbázisfüggvények"
      },
      {
       "t": "p",
       "s": "`=AB.DARAB2(A1:J151;\"Név\";N1:O2)`: a teljes tábla, a mező neve, és a feltételtábla. A feltételek logikája ugyanaz, mint az irányított szűrőnél. Van AB.SZUM, AB.ÁTLAG, AB.MAX, AB.MIN is."
      },
      {
       "t": "h",
       "s": "Gyakorlótáblázat"
      },
      {
       "t": "racs",
       "s": "felveteli"
      }
     ],
     "gy": [
      {
       "f": "Melyik nyelv volt a legnépszerűbb első nyelv? Készíts kimutatást!",
       "m": [
        {
         "t": "p",
         "s": "Sorok: Nyelv1, értékek: Név darabszáma. A legtöbb a **francia (34)**, utána spanyol (33), német (31)."
        }
       ]
      },
      {
       "f": "Írj képletet: hány reálos ért el legalább 45 pontot matematikából (G oszlop)?",
       "m": [
        {
         "t": "p",
         "s": "`=DARABHATÖBB(D2:D151;\"reál\";G2:G151;\">=45\")`"
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi kell a részösszeg előtt?",
       "v": [
        "rendezés a csoport szerint",
        "szűrés",
        "diagram",
        "védelem"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hol az összegzendő tartomány a SZUMHATÖBB-ben?",
       "v": [
        "az első helyen",
        "az utolsó helyen",
        "a másodikon",
        "nem kell megadni"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit teszel, ha a forrásadat változott?",
       "v": [
        "frissítem a kimutatást",
        "semmit, magától frissül",
        "újragépelem",
        "átnevezem"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Írj képletet: hány \"humán\" van a D2:D151 tartományban?",
       "v": [
        "=DARABTELI(D2:D151;\"humán\")",
        "=DARABHATÖBB(D2:D151;\"humán\")"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "kimutatás (pivot)",
       "m": "az adatokat több szempont szerint csoportosító és összesítő táblázat"
      },
      {
       "f": "DARABHATÖBB",
       "m": "több feltételnek egyszerre megfelelő sorok száma"
      }
     ]
    }
   ]
  },
  {
   "cim": "Adatbázis-tervezés",
   "leckek": [
    {
     "id": "relcisadatmodell53-57",
     "cim": "Relációs adatmodell",
     "o": "53–57",
     "cel": [
      "mondatból táblákat tervezel",
      "felismered a redundanciát, és szétbontod a táblát",
      "kulcsokat és kapcsolatokat adsz meg"
     ],
     "b": [
      {
       "t": "p",
       "s": "Írj **típusmondatot**: „Pista, aki 2010-ben Sopronban született, angolul tanul, és a soproni Piros iskolába jár.” Minden változó szó egy tulajdonság: név, születési év, hely, nyelv, iskola."
      },
      {
       "t": "h",
       "s": "Miért nem jó egyetlen nagy tábla?"
      },
      {
       "t": "tab",
       "s": [
        [
         "név",
         "nyelvek",
         "iskola",
         "város"
        ],
        [
         "Nóra",
         "angol, német",
         "Piros",
         "Budapest"
        ],
        [
         "Pista",
         "angol",
         "Piros",
         "Budapest"
        ]
       ]
      },
      {
       "t": "ul",
       "s": [
        "Egy cellában **több adat** van: nem lehet rá jól keresni.",
        "A „Piros – Budapest” **ismétlődik** (redundancia): ha elköltözik az iskola, mindenhol át kell írni, és egy kimaradhat."
       ]
      },
      {
       "t": "p",
       "s": "Megoldás: külön tábla a diáknak, az iskolának, a nyelvnek."
      },
      {
       "t": "h",
       "s": "Kapcsolatok"
      },
      {
       "t": "tab",
       "s": [
        [
         "Típus",
         "Példa",
         "Megvalósítás"
        ],
        [
         "1 : N",
         "egy iskola – sok diák",
         "a diák táblába kerül az iskola azonosítója"
        ],
        [
         "N : M",
         "diák – nyelv",
         "kapcsolótábla két idegen kulccsal"
        ],
        [
         "1 : 1",
         "megye – megyeszékhely",
         "ritka"
        ]
       ]
      },
      {
       "t": "p",
       "s": "**Elsődleges kulcs:** egyértelműen azonosít. **Idegen kulcs:** egy másik tábla kulcsára mutat."
      },
      {
       "t": "abra",
       "s": "kapcsolat"
      },
      {
       "t": "p",
       "s": "Tömör jelölés: ebéd(**azonosító**, vendégazonosító, menüazonosító, dátum, desszert, érkezés, távozás)."
      },
      {
       "t": "tipp",
       "s": "A kiszámítható adatot (életkor) ne tárold: holnap már hibás lehet."
      }
     ],
     "gy": [
      {
       "f": "„Az ABC-123 rendszámú, Kia típusú, 2013-ban gyártott autót 2018-ban és 2020-ban ellenőrizték, mindkétszer megfelelt.” Tervezz táblákat!",
       "m": [
        {
         "t": "p",
         "s": "autó(**rendszám**, típus, gyártási év) és vizsga(**azonosító**, rendszám, dátum, megfelelt). Egy autóhoz sok vizsga tartozik: 1 : N."
        }
       ]
      },
      {
       "f": "Diákok és szakkörök: egy diák több szakkörre járhat. Milyen táblák kellenek?",
       "m": [
        {
         "t": "p",
         "s": "diák(**azonosító**, név), szakkör(**azonosító**, név, nap), jelentkezés(**diákazonosító, szakkörazonosító**). N : M kapcsolat, a jelentkezés a kapcsolótábla."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi a redundancia?",
       "v": [
        "ugyanaz az adat fölöslegesen többször szerepel",
        "hiányzó adat",
        "titkos adat",
        "sok tábla"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hogyan valósul meg az N : M kapcsolat?",
       "v": [
        "kapcsolótáblával",
        "hosszabb névvel",
        "két elsődleges kulccsal egy mezőben",
        "sehogy"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hová kerül az idegen kulcs 1 : N esetén?",
       "v": [
        "az N oldali táblába",
        "az 1 oldali táblába",
        "mindkettőbe",
        "külön fájlba"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "redundancia",
       "m": "ugyanannak az adatnak a fölösleges, többszörös tárolása"
      },
      {
       "f": "idegen kulcs",
       "m": "másik tábla elsődleges kulcsára hivatkozó mező"
      },
      {
       "f": "kapcsolótábla",
       "m": "az N:M kapcsolatot megvalósító tábla"
      }
     ]
    },
    {
     "id": "ltrehozssimportls58-67",
     "cim": "Létrehozás és importálás",
     "o": "58–67",
     "cel": [
      "mezőtípust választasz",
      "táblát hozol létre SQL-lel, és rekordot viszel fel",
      "szövegfájlból importálsz"
     ],
     "b": [
      {
       "t": "tab",
       "s": [
        [
         "Adat",
         "Access",
         "SQL"
        ],
        [
         "név",
         "rövid szöveg",
         "varchar(50)"
        ],
        [
         "darabszám",
         "szám, hosszú egész",
         "integer"
        ],
        [
         "terület",
         "szám, dupla",
         "double"
        ],
        [
         "születésnap",
         "dátum/idő",
         "date"
        ],
        [
         "igen/nem",
         "igen/nem",
         "boolean"
        ],
        [
         "sorszám",
         "számláló",
         "auto_increment"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A telefonszám és az irányítószám **szöveg**: nem számolsz vele, és a kezdő nulla elveszne."
      },
      {
       "t": "p",
       "s": "Ez az oldal valódi adatbázist futtat a tankönyv adataival (városok, étkezés, javítás). Próbáld ki!"
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "CREATE TABLE szakkör (\n  azonosító INTEGER PRIMARY KEY,\n  név TEXT,\n  létszám INTEGER\n);\nINSERT INTO szakkör (azonosító, név, létszám) VALUES (1, 'drón', 12);\nINSERT INTO szakkör VALUES (2, 'robotika', 15);\nSELECT * FROM szakkör;"
      },
      {
       "t": "p",
       "s": "Ha kétszer futtatod, hibát kapsz: a tábla már létezik. Az oldal frissítése visszaállít mindent."
      },
      {
       "t": "h",
       "s": "Importálás Accessben"
      },
      {
       "t": "ol",
       "s": [
        "Külső adatok > Szövegfájl.",
        "Tagolt, elválasztó: tabulátor.",
        "**Az első sor tartalmazza a mezőneveket?** A megye.txt és a város.txt fájlnál nem, a többinél igen.",
        "Kódolás: ha rosszak az ékezetek, próbáld az UTF-8-at vagy a közép-európait.",
        "Típusok és elsődleges kulcs megadása.",
        "Ellenőrizd a rekordszámot!"
       ]
      },
      {
       "t": "hiba",
       "s": "Kapcsolt tábláknál a sorrend fontos: előbb a megyék, aztán a városok. A város nem hivatkozhat még nem létező megyére (hivatkozási integritás)."
      }
     ],
     "gy": [
      {
       "f": "Hány rekord van a táblákban? Ellenőrizd az importot!",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT 'város' AS tábla, COUNT(*) AS db FROM város\nUNION ALL SELECT 'megye', COUNT(*) FROM megye\nUNION ALL SELECT 'vendég', COUNT(*) FROM vendég\nUNION ALL SELECT 'ebéd', COUNT(*) FROM ebéd\nUNION ALL SELECT 'ügyfél', COUNT(*) FROM ügyfél\nUNION ALL SELECT 'munka', COUNT(*) FROM munka;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT 'város' AS tábla, COUNT(*) AS db FROM város\nUNION ALL SELECT 'megye', COUNT(*) FROM megye\nUNION ALL SELECT 'vendég', COUNT(*) FROM vendég\nUNION ALL SELECT 'ebéd', COUNT(*) FROM ebéd\nUNION ALL SELECT 'ügyfél', COUNT(*) FROM ügyfél\nUNION ALL SELECT 'munka', COUNT(*) FROM munka;",
        "n": "Kellenek ezek az oszlopok: a tábla neve és a rekordszám, mind a hat táblához (város, megye, vendég, ebéd, ügyfél, munka), egyetlen eredményben (UNION ALL)."
       }
      },
      {
       "f": "Milyen típus kell: adószám, testmagasság (cm), vegetáriánus-e, kölcsönzés ideje?",
       "m": [
        {
         "t": "p",
         "s": "Adószám: szöveg. Magasság: egész szám. Vegetáriánus: igen/nem. Kölcsönzés ideje: dátum/idő."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Miért szöveg az irányítószám?",
       "v": [
        "nem számolunk vele",
        "túl nagy szám",
        "nincs számtípus",
        "így rövidebb"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik táblát töltöd fel előbb?",
       "v": [
        "megye, aztán város",
        "város, aztán megye",
        "mindegy",
        "csak a várost"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent, ha import után „ÅrvÃ­z” látszik?",
       "v": [
        "rossz karakterkódolást",
        "vírust",
        "rossz elválasztót",
        "hiányzó kulcsot"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Hány megye rekordja van az adatbázisban (Budapest nélkül)?",
       "v": [
        "19"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "hivatkozási integritás",
       "m": "az idegen kulcs csak létező rekordra mutathat"
      },
      {
       "f": "importálás",
       "m": "külső fájl adatainak betöltése az adatbázisba"
      }
     ]
    }
   ]
  },
  {
   "cim": "SQL-lekérdezések",
   "leckek": [
    {
     "id": "azelslekrdezsekselectwhe68-76",
     "cim": "Az első lekérdezések: SELECT, WHERE",
     "o": "68–76",
     "cel": [
      "kiválasztasz oszlopokat és sorokat",
      "helyesen kombinálod az AND, OR, NOT feltételeket"
     ],
     "b": [
      {
       "t": "p",
       "s": "A lekérdezés egy kérdés az adatbázishoz: **mit** (SELECT), **honnan** (FROM), **milyen feltétellel** (WHERE)."
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "SELECT név, terület, lélekszám\nFROM város\nWHERE terület > 300 AND lélekszám > 100000;"
      },
      {
       "t": "p",
       "s": "A `*` minden mezőt jelent. Írd át a feltételt, és futtasd újra!"
      },
      {
       "t": "tab",
       "s": [
        [
         "Jel",
         "Jelentés"
        ],
        [
         "`=  <>`",
         "egyenlő, nem egyenlő"
        ],
        [
         "`<  <=  >  >=`",
         "kisebb, legfeljebb, nagyobb, legalább"
        ],
        [
         "`BETWEEN a AND b`",
         "a és b között, a határokkal együtt"
        ],
        [
         "`IN (a, b, c)`",
         "valamelyik a felsoroltak közül"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Zárójel dönt"
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "SELECT név, terület, megyeijogú, lélekszám\nFROM város\nWHERE terület > 100 AND (megyeijogú = 1 OR lélekszám > 40000);"
      },
      {
       "t": "p",
       "s": "Az AND erősebb, mint az OR, mint a szorzás az összeadásnál. Vedd ki a zárójelet, és nézd meg, hány sor lesz!"
      },
      {
       "t": "tipp",
       "s": "**Access-lekérdezőrács:** egy soron belüli feltételek között ÉS, a „vagy” sorok között VAGY van. Accessben az igaz értéke `True`, itt `1`."
      },
      {
       "t": "hiba",
       "s": "„300 km²-nél nagyobb” → `>`, de „legalább 300” → `>=`. Olvasd el kétszer a feladatot!"
      }
     ],
     "gy": [
      {
       "f": "Melyek az 50 000 és 100 000 fő közötti megyei jogú városok?",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT név, lélekszám FROM város\nWHERE megyeijogú = 1 AND lélekszám BETWEEN 50000 AND 100000;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT név, lélekszám FROM város\nWHERE megyeijogú = 1 AND lélekszám BETWEEN 50000 AND 100000;",
        "n": "Kellenek ezek az oszlopok: név, lélekszám."
       }
      },
      {
       "f": "Mely városok területe kisebb 10 km²-nél?",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT név, terület FROM város WHERE terület < 10;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT név, terület FROM város WHERE terület < 10;",
        "n": "Kellenek ezek az oszlopok: név, terület."
       }
      },
      {
       "f": "Hogyan írod másképp: NOT (terület > 100 OR lélekszám > 50000)?",
       "m": [
        {
         "t": "p",
         "s": "De Morgan szerint `terület <= 100 AND lélekszám <= 50000`."
        },
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT név FROM város WHERE terület <= 100 AND lélekszám <= 50000;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT név FROM város WHERE terület <= 100 AND lélekszám <= 50000;",
        "n": "Kellenek ezek az oszlopok: név."
       }
      }
     ],
     "k": [
      {
       "t": "be",
       "k": "Melyik kulcsszó után írjuk a sorokra vonatkozó feltételt?",
       "v": [
        "WHERE"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Hány város nagyobb 300 km²-nél úgy, hogy 100 000-nél többen lakják? Futtasd le!",
       "v": [
        "3"
       ],
       "m": "Budapest, Debrecen, Kecskemét."
      },
      {
       "t": "v",
       "k": "Mit jelent a SELECT *?",
       "v": [
        "minden mezőt",
        "minden táblát",
        "szorzást",
        "az első sort"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik értékelődik ki előbb?",
       "v": [
        "AND",
        "OR",
        "egyszerre",
        "amelyik balra van"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "lekérdezés",
       "m": "az adatbázisnak feltett, formálisan megfogalmazott kérdés"
      },
      {
       "f": "SQL",
       "m": "a relációs adatbázisok szabványos nyelve"
      }
     ]
    },
    {
     "id": "szvegdtumid77-84",
     "cim": "Szöveg, dátum, idő",
     "o": "77–84",
     "cel": [
      "mintára illesztesz a LIKE segítségével",
      "dátumra és időre szűrsz",
      "kiszűröd az ismétlődést"
     ],
     "b": [
      {
       "t": "h",
       "s": "LIKE: hasonlít rá"
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "SELECT név, település, cím\nFROM ügyfél\nWHERE név LIKE '% Eszter%' AND cím LIKE 'Verseny%';"
      },
      {
       "t": "tab",
       "s": [
        [
         "Jelentés",
         "Szabványos SQL",
         "Access"
        ],
        [
         "bármennyi karakter",
         "`%`",
         "`*`"
        ],
        [
         "pontosan egy karakter",
         "`_`",
         "`?`"
        ]
       ]
      },
      {
       "t": "p",
       "s": "`'% Eszter%'` szóközzel az elején: így az Eszter csak **utónév** lehet."
      },
      {
       "t": "h",
       "s": "Dátum és idő"
      },
      {
       "t": "p",
       "s": "Ezen az oldalon a dátum `'2020-10-05'`, az idő `'11:40:00'` alakú. Accessben `#10/5/2020#` (hónap/nap/év!) és `#11:40:00#`."
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "SELECT DISTINCT menüazonosító\nFROM ebéd\nWHERE dátum = '2020-10-05' AND érkezés BETWEEN '11:00:00' AND '11:59:59';"
      },
      {
       "t": "p",
       "s": "A **DISTINCT** minden különböző értéket csak egyszer ír ki. Próbáld ki nélküle!"
      },
      {
       "t": "tipp",
       "s": "A nap 12. órája a 11:00:00–11:59:59 közötti idő. Accessben: `Hour(érkezés)=11`."
      },
      {
       "t": "hiba",
       "s": "A `LIKE '%Pál%'` a Pálmát is megtalálja. Gondold végig, mi állhat a keresett szó előtt és után!"
      }
     ],
     "gy": [
      {
       "f": "Listázd azokat a városokat, amelyek nevében szerepel a „város” vagy a „falu”!",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT név FROM város WHERE név LIKE '%város%' OR név LIKE '%falu%';"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT név FROM város WHERE név LIKE '%város%' OR név LIKE '%falu%';",
        "n": "Kellenek ezek az oszlopok: név."
       }
      },
      {
       "f": "Mely napokon ebédelt a 191-es vendég?",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT DISTINCT dátum FROM ebéd WHERE vendégazonosító = 191 ORDER BY dátum;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT DISTINCT dátum FROM ebéd WHERE vendégazonosító = 191 ORDER BY dátum;",
        "n": "Kellenek ezek az oszlopok: dátum, minden nap egyszer."
       }
      },
      {
       "f": "Kik azok, akik a „K” betűs településeken laknak a vendégek közül?",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT vezetéknév, utónév, település FROM vendég WHERE település LIKE 'K%';"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT vezetéknév, utónév, település FROM vendég WHERE település LIKE 'K%';",
        "n": "Kellenek ezek az oszlopok: vezetéknév, utónév, település."
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mit talál meg a `LIKE 'Kis%'`?",
       "v": [
        "a „Kis” kezdetű szövegeket",
        "a „Kis” végűeket",
        "csak a „Kis” szót",
        "a „Kis” nélkülieket"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mire jó a DISTINCT?",
       "v": [
        "elhagyja az ismétlődő sorokat",
        "rendez",
        "összead",
        "törli a rekordot"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent Accessben a #10/5/2020#?",
       "v": [
        "2020. október 5.",
        "2020. május 10.",
        "két szám hányadosa",
        "megjegyzés"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Szabványos SQL-ben melyik jel helyettesít tetszőleges számú karaktert?",
       "v": [
        "%"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "LIKE",
       "m": "szöveg mintához hasonlítása helyettesítő karakterekkel"
      },
      {
       "f": "DISTINCT",
       "m": "az ismétlődő eredménysorok elhagyása"
      }
     ]
    },
    {
     "id": "rendezsstbbtbla85-92",
     "cim": "Rendezés és több tábla",
     "o": "85–92",
     "cel": [
      "rendezed az eredményt, és kiválasztod az első néhányat",
      "összekapcsolsz táblákat"
     ],
     "b": [
      {
       "t": "kod",
       "ny": "sql",
       "s": "SELECT név, lélekszám\nFROM város\nORDER BY lélekszám DESC\nLIMIT 5;"
      },
      {
       "t": "p",
       "s": "`ASC` növekvő (alapértelmezett), `DESC` csökkenő. Több szempont vesszővel: `ORDER BY vezetéknév, utónév`. Accessben LIMIT helyett: `SELECT TOP 5 név …`"
      },
      {
       "t": "tipp",
       "s": "Accessben a TOP 1 **holtversenynél több sort** is adhat, a LIMIT 1 mindig pontosan egyet."
      },
      {
       "t": "h",
       "s": "Táblák összekapcsolása"
      },
      {
       "t": "p",
       "s": "Az ebéd táblában csak a vendég azonosítója van. A névhez kell a vendég tábla is:"
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "SELECT vendég.vezetéknév, vendég.utónév, menü.név, ebéd.dátum\nFROM vendég, ebéd, menü\nWHERE vendég.azonosító = ebéd.vendégazonosító\n  AND ebéd.menüazonosító = menü.azonosító\n  AND ebéd.dátum = '2020-10-05'\nORDER BY vendég.vezetéknév, vendég.utónév;"
      },
      {
       "t": "p",
       "s": "Ugyanez korszerűbben, INNER JOIN-nal:"
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "SELECT v.vezetéknév, v.utónév, m.név\nFROM vendég AS v\nINNER JOIN ebéd AS e ON v.azonosító = e.vendégazonosító\nINNER JOIN menü AS m ON e.menüazonosító = m.azonosító\nWHERE e.dátum = '2020-10-05';"
      },
      {
       "t": "p",
       "s": "Az `AS` rövid álnevet ad."
      },
      {
       "t": "hiba",
       "s": "Ha kimarad a kapcsolat feltétele, minden sor minden sorral párosul: 197 vendég × 4 menü = 788 értelmetlen sor. Ez a **Descartes-szorzat**."
      },
      {
       "t": "hiba",
       "s": "A köztes tábla is kell! A vendég és a menü között nincs közvetlen kapcsolat, csak az ebéden keresztül."
      }
     ],
     "gy": [
      {
       "f": "Hány órakor érkezett az első vendég 2020. 10. 06-án?",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT érkezés FROM ebéd WHERE dátum = '2020-10-06' ORDER BY érkezés LIMIT 1;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT érkezés FROM ebéd WHERE dátum = '2020-10-06' ORDER BY érkezés LIMIT 1;",
        "n": "Kellenek ezek az oszlopok: érkezés, egyetlen sor."
       }
      },
      {
       "f": "Írd ki minden város mellé a megyéjét, megye, azon belül város szerint rendezve!",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT megye.név AS megye, város.név AS város\nFROM város, megye\nWHERE város.megyeazonosító = megye.azonosító\nORDER BY megye.név, város.név;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT megye.név AS megye, város.név AS város\nFROM város, megye\nWHERE város.megyeazonosító = megye.azonosító\nORDER BY megye.név, város.név;",
        "n": "Kellenek ezek az oszlopok: megye neve, város neve.",
        "rend": 1
       }
      },
      {
       "f": "Melyik megyének mi a székhelye?",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT megye.név, város.név AS székhely\nFROM megye INNER JOIN város ON megye.megyeszékhelyazonosító = város.azonosító;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT megye.név, város.név AS székhely\nFROM megye INNER JOIN város ON megye.megyeszékhelyazonosító = város.azonosító;",
        "n": "Kellenek ezek az oszlopok: megye neve, székhely neve."
       }
      }
     ],
     "k": [
      {
       "t": "be",
       "k": "Melyik kulcsszóval rendezel csökkenő sorrendbe?",
       "v": [
        "DESC",
        "ORDER BY DESC"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi történik kapcsolati feltétel nélkül?",
       "v": [
        "minden sor minden sorral párosul",
        "üres eredmény lesz",
        "hibaüzenet jön",
        "csak az első tábla látszik"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért kell a vendég–menü lekérdezéshez az ebéd tábla?",
       "v": [
        "az köti össze a kettőt",
        "hogy több oszlop legyen",
        "a dátum miatt mindig kötelező",
        "nem kell"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Accessben mi felel meg a LIMIT 5-nek?",
       "v": [
        "TOP 5",
        "FIRST 5",
        "MAX 5",
        "ROW 5"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "INNER JOIN",
       "m": "két tábla összetartozó sorainak összekapcsolása"
      },
      {
       "f": "Descartes-szorzat",
       "m": "két tábla minden sorának párosítása minden sorral"
      }
     ]
    },
    {
     "id": "szmtottmezsaggregls93-99",
     "cim": "Számított mező és aggregálás",
     "o": "93–99",
     "cel": [
      "kifejezést számolsz és elnevezel",
      "csoportosítasz GROUP BY segítségével, szűrsz HAVING-gel"
     ],
     "b": [
      {
       "t": "h",
       "s": "Számított mező"
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "SELECT név, ROUND(lélekszám / terület) AS népsűrűség\nFROM város\nORDER BY lélekszám / terület DESC\nLIMIT 10;"
      },
      {
       "t": "h",
       "s": "Aggregáló függvények"
      },
      {
       "t": "p",
       "s": "`COUNT` darab, `SUM` összeg, `AVG` átlag, `MIN`, `MAX`."
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "SELECT COUNT(*) AS városok, SUM(lélekszám) AS lakók, ROUND(AVG(terület), 1) AS átlagterület\nFROM város;"
      },
      {
       "t": "h",
       "s": "Csoportosítás"
      },
      {
       "t": "p",
       "s": "A GROUP BY kupacokba rakja a sorokat, és minden kupacból **egy** eredménysor lesz."
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "SELECT dátum, MIN(érkezés) AS nyitás, MAX(távozás) AS zárás, COUNT(*) AS vendég\nFROM ebéd\nGROUP BY dátum;"
      },
      {
       "t": "h",
       "s": "WHERE vagy HAVING?"
      },
      {
       "t": "ul",
       "s": [
        "**WHERE:** a csoportosítás **előtt** szűri a sorokat.",
        "**HAVING:** a csoportosítás **után** szűri a csoportokat, ezért ott állhat COUNT, SUM."
       ]
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "SELECT dátum, COUNT(*) AS desszertek\nFROM ebéd\nWHERE desszert = 1\nGROUP BY dátum\nHAVING COUNT(*) >= 100\nORDER BY desszertek DESC;"
      },
      {
       "t": "tab",
       "s": [
        [
         "Sorrend írásban"
        ],
        [
         "SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY"
        ]
       ]
      },
      {
       "t": "hiba",
       "s": "Ami a SELECT-ben nem aggregáló függvényben áll, annak szerepelnie kell a GROUP BY-ban is."
      }
     ],
     "gy": [
      {
       "f": "Melyik menüből hány fogyott?",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT menü.név, COUNT(*) AS db\nFROM ebéd INNER JOIN menü ON ebéd.menüazonosító = menü.azonosító\nGROUP BY menü.név\nORDER BY db DESC;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT menü.név, COUNT(*) AS db\nFROM ebéd INNER JOIN menü ON ebéd.menüazonosító = menü.azonosító\nGROUP BY menü.név\nORDER BY db DESC;",
        "n": "Kellenek ezek az oszlopok: menü neve, darabszám."
       }
      },
      {
       "f": "Évente mennyi volt a javítócég bevétele? Egy munka ára: anyagár + kiszállási díj + 5000 · munkaidő.",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT substr(fizetés, 1, 4) AS év,\n       SUM(anyagár + kiszállásidíj + 5000 * munkaidő) AS bevétel\nFROM munka INNER JOIN típus ON munka.típusid = típus.id\nWHERE fizetés IS NOT NULL\nGROUP BY év;"
        },
        {
         "t": "p",
         "s": "Accessben az év: `Year(fizetés)`."
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT substr(fizetés, 1, 4) AS év,\n       SUM(anyagár + kiszállásidíj + 5000 * munkaidő) AS bevétel\nFROM munka INNER JOIN típus ON munka.típusid = típus.id\nWHERE fizetés IS NOT NULL\nGROUP BY év;",
        "n": "Kellenek ezek az oszlopok: év, bevétel. Csak a kifizetett munkák számítanak."
       }
      },
      {
       "f": "Mely megyékben van legalább 20 város?",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT megye.név, COUNT(*) AS db\nFROM város INNER JOIN megye ON város.megyeazonosító = megye.azonosító\nGROUP BY megye.név\nHAVING COUNT(*) >= 20\nORDER BY db DESC;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT megye.név, COUNT(*) AS db\nFROM város INNER JOIN megye ON város.megyeazonosító = megye.azonosító\nGROUP BY megye.név\nHAVING COUNT(*) >= 20\nORDER BY db DESC;",
        "n": "Kellenek ezek az oszlopok: megye neve, városok száma."
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Darabszámra vonatkozó feltételt hová írsz?",
       "v": [
        "HAVING",
        "WHERE",
        "ORDER BY",
        "SELECT"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hány sort ad a GROUP BY dátum 21 különböző napnál?",
       "v": [
        "21",
        "1",
        "annyit, ahány ebéd volt",
        "42"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik függvény ad átlagot?",
       "v": [
        "AVG",
        "SUM",
        "COUNT",
        "MEAN"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Melyik menüből fogyott a legtöbb? Futtasd le az első feladatot!",
       "v": [
        "diétás"
       ],
       "m": "1279 adag."
      }
     ],
     "sz": [
      {
       "f": "aggregáló függvény",
       "m": "több sorból egy értéket számoló függvény"
      },
      {
       "f": "GROUP BY",
       "m": "a sorok csoportosítása azonos érték szerint"
      },
      {
       "f": "HAVING",
       "m": "feltétel a csoportokra"
      }
     ]
    },
    {
     "id": "segdlekrdezsshinyzadatok100-108",
     "cim": "Segédlekérdezés és hiányzó adatok",
     "o": "100–108",
     "cel": [
      "egyik lekérdezés eredményét felhasználod a másikban",
      "megtalálod azt, ami nincs: LEFT JOIN, IS NULL, NOT IN"
     ],
     "b": [
      {
       "t": "p",
       "s": "Melyik városok kisebbek az átlagnál? Előbb kell az átlag, aztán az összehasonlítás. Az **allekérdezés** zárójelben áll, és előbb fut le:"
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "SELECT név, terület\nFROM város\nWHERE terület < (SELECT AVG(terület) FROM város)\nORDER BY terület;"
      },
      {
       "t": "p",
       "s": "Kistelek megyéjének többi városa:"
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "SELECT név\nFROM város\nWHERE megyeazonosító = (SELECT megyeazonosító FROM város WHERE név = 'Kistelek')\n  AND név <> 'Kistelek';"
      },
      {
       "t": "tipp",
       "s": "Ha a belső lekérdezés **több sort** adhat, `=` helyett `IN` kell."
      },
      {
       "t": "h",
       "s": "Ami nincs"
      },
      {
       "t": "p",
       "s": "Melyik város **nem** megyeszékhely? Az INNER JOIN csak a párosítható sorokat tartja meg. A **LEFT JOIN** a bal tábla minden sorát megtartja, és ahol nincs pár, ott üres (NULL) érték áll."
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "SELECT város.név\nFROM város LEFT JOIN megye ON megye.megyeszékhelyazonosító = város.azonosító\nWHERE megye.név IS NULL;"
      },
      {
       "t": "p",
       "s": "Ugyanez NOT IN-nel:"
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "SELECT név FROM város\nWHERE azonosító NOT IN (SELECT megyeszékhelyazonosító FROM megye);"
      },
      {
       "t": "hiba",
       "s": "`= NULL` sosem igaz! A NULL azt jelenti: ismeretlen. Mindig `IS NULL` vagy `IS NOT NULL`."
      },
      {
       "t": "hiba",
       "s": "„Ki nem evett húsimádó menüt?” Nem jó a `WHERE menü <> 'A'`: ez azokat adja, akik ettek mást **is**. A helyes út: aki **nincs benne** a húsimádót evők listájában."
      }
     ],
     "gy": [
      {
       "f": "Kik nem kértek soha húsimádó (A) menüt?",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT vezetéknév, utónév FROM vendég\nWHERE azonosító NOT IN (SELECT vendégazonosító FROM ebéd WHERE menüazonosító = 'A');"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT vezetéknév, utónév FROM vendég\nWHERE azonosító NOT IN (SELECT vendégazonosító FROM ebéd WHERE menüazonosító = 'A');",
        "n": "Kellenek ezek az oszlopok: vezetéknév, utónév."
       }
      },
      {
       "f": "Mely városok népesebbek Szegednél?",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT név, lélekszám FROM város\nWHERE lélekszám > (SELECT lélekszám FROM város WHERE név = 'Szeged');"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT név, lélekszám FROM város\nWHERE lélekszám > (SELECT lélekszám FROM város WHERE név = 'Szeged');",
        "n": "Kellenek ezek az oszlopok: név, lélekszám."
       }
      },
      {
       "f": "Mely munkákat nem fizették még ki, és ki az ügyfél?",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT ügyfél.név, munka.bejelentés, munka.anyagár\nFROM munka INNER JOIN ügyfél ON munka.ügyfélid = ügyfél.id\nWHERE munka.fizetés IS NULL;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT ügyfél.név, munka.bejelentés, munka.anyagár\nFROM munka INNER JOIN ügyfél ON munka.ügyfélid = ügyfél.id\nWHERE munka.fizetés IS NULL;",
        "n": "Kellenek ezek az oszlopok: ügyfél neve, bejelentés, anyagár."
       }
      }
     ],
     "k": [
      {
       "t": "be",
       "k": "Hány munka nincs még kifizetve? Futtasd le az utolsó feladatot!",
       "v": [
        "5"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit tart meg a LEFT JOIN?",
       "v": [
        "a bal tábla minden sorát",
        "csak a párosított sorokat",
        "a jobb tábla minden sorát",
        "semmit"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hogyan keresel üres mezőt?",
       "v": [
        "IS NULL",
        "= NULL",
        "= 0",
        "= ''"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mikor kell IN az = helyett?",
       "v": [
        "ha a belső lekérdezés több sort adhat",
        "mindig",
        "ha szöveget keresel",
        "ha nincs kulcs"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "allekérdezés",
       "m": "lekérdezésbe ágyazott másik lekérdezés"
      },
      {
       "f": "LEFT JOIN",
       "m": "a bal tábla minden sorát megtartó összekapcsolás"
      },
      {
       "f": "NULL",
       "m": "hiányzó, ismeretlen érték"
      }
     ]
    },
    {
     "id": "jelentsrlapmdostlekrdezs109-120",
     "cim": "Jelentés, űrlap, módosító lekérdezések",
     "o": "109–120",
     "cel": [
      "jelentést és űrlapot tervezel",
      "biztonságosan módosítasz és törölsz SQL-lel"
     ],
     "b": [
      {
       "t": "p",
       "s": "**Jelentés:** nyomtatható, csoportosított lista a lekérdezésből. Részei: jelentésfej (egyszer), oldalfej (minden oldalon), csoportfej, törzs (minden rekord), csoportláb (részösszeg), jelentésláb."
      },
      {
       "t": "p",
       "s": "**Űrlap:** képernyős adatbevitel. Jó, ha segít: legördülő lista a típusokhoz, ellenőrzés (`munkaidő > 0`), hibaüzenet magyarul."
      },
      {
       "t": "tipp",
       "s": "Amit a táblában érvényességi szabályként adsz meg, az minden űrlapon működik."
      },
      {
       "t": "h",
       "s": "Ami nem csak kérdez"
      },
      {
       "t": "tab",
       "s": [
        [
         "Parancs",
         "Mit csinál?"
        ],
        [
         "INSERT INTO",
         "új rekord"
        ],
        [
         "UPDATE … SET",
         "módosít"
        ],
        [
         "DELETE FROM",
         "töröl"
        ],
        [
         "CREATE TABLE … AS SELECT",
         "táblát készít a lekérdezésből"
        ]
       ]
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "SELECT id, név, irszám FROM ügyfél WHERE id <= 3;\nUPDATE ügyfél SET irszám = '9999' WHERE id = 1;\nSELECT id, név, irszám FROM ügyfél WHERE id <= 3;"
      },
      {
       "t": "hiba",
       "s": "WHERE nélkül az UPDATE és a DELETE **minden sorra** hat! Előbb futtasd le ugyanazzal a feltétellel SELECT-ként, nézd meg, mit érint, és csak utána módosíts. Előtte biztonsági mentés!"
      },
      {
       "t": "h",
       "s": "Kereszttáblás lekérdezés"
      },
      {
       "t": "p",
       "s": "Két szempont szerinti összesítés, mint a kimutatás. Accessben TRANSFORM … PIVOT, itt így megy:"
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "SELECT ügyfél.név,\n       SUM(típus.név = 'víz') AS víz,\n       SUM(típus.név = 'gáz') AS gáz,\n       SUM(típus.név = 'klíma') AS klíma\nFROM munka\nJOIN ügyfél ON munka.ügyfélid = ügyfél.id\nJOIN típus ON munka.típusid = típus.id\nGROUP BY ügyfél.név\nORDER BY ügyfél.név;"
      }
     ],
     "gy": [
      {
       "f": "Emeld meg 10%-kal a gázszerelés kiszállási díját, és ellenőrizd!",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "UPDATE típus SET kiszállásidíj = kiszállásidíj * 1.1 WHERE név = 'gáz';\nSELECT * FROM típus;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "UPDATE típus SET kiszállásidíj = kiszállásidíj * 1.1 WHERE név = 'gáz';\nSELECT * FROM típus;",
        "n": "Kellenek ezek az oszlopok: UPDATE után SELECT * FROM típus."
       }
      },
      {
       "f": "Tervezz jelentést a menzának: naponta, menünként az adagok száma és bevétele!",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT dátum, menü.név, COUNT(*) AS adag, SUM(ár) AS bevétel\nFROM ebéd JOIN menü ON ebéd.menüazonosító = menü.azonosító\nGROUP BY dátum, menü.név\nORDER BY dátum, menü.név;"
        },
        {
         "t": "p",
         "s": "Csoportfej: dátum; törzs: menü, adag, bevétel; csoportláb: napi összesen."
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT dátum, menü.név, COUNT(*) AS adag, SUM(ár) AS bevétel\nFROM ebéd JOIN menü ON ebéd.menüazonosító = menü.azonosító\nGROUP BY dátum, menü.név\nORDER BY dátum, menü.név;",
        "n": "Kellenek ezek az oszlopok: dátum, menü neve, adagok száma, bevétel."
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi történik: `DELETE FROM ügyfél;`?",
       "v": [
        "minden ügyfél törlődik",
        "az első ügyfél törlődik",
        "semmi",
        "hibát ad mindig"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hol jelenik meg a csoport részösszege a jelentésben?",
       "v": [
        "a csoportlábban",
        "az oldalfejben",
        "a törzsben",
        "a címben"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi az óvatos módszer törlés előtt?",
       "v": [
        "ugyanazzal a feltétellel SELECT-et futtatok",
        "törlöm, aztán megnézem",
        "bezárom a programot",
        "átnevezem a mezőt"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "jelentés",
       "m": "az adatok nyomtatható, csoportosított megjelenítése"
      },
      {
       "f": "űrlap",
       "m": "az adatbevitelt segítő képernyős felület"
      },
      {
       "f": "UPDATE",
       "m": "meglévő rekordok módosítása"
      }
     ]
    }
   ]
  },
  {
   "cim": "Mesterséges intelligencia és titkosítás",
   "leckek": [
    {
     "id": "mestersgesintelligenciab121-124",
     "cim": "Mesterséges intelligencia, Big Data, IoT",
     "o": "121–124",
     "cel": [
      "elmagyarázod, mi a gépi tanulás",
      "kritikusan használod az MI válaszait"
     ],
     "b": [
      {
       "t": "p",
       "s": "A **mesterséges intelligencia** (MI) olyan rendszer, amely emberi gondolkodást igénylő feladatot old meg: felismer, fordít, javasol. A mai MI-k egy-egy területen erősek, de nem úgy „értik” a világot, mint mi."
      },
      {
       "t": "h",
       "s": "Gépi tanulás"
      },
      {
       "t": "p",
       "s": "Hagyományos program: ember írja a szabályt. **Gépi tanulás:** a gép **példákból** találja meg a szabályt. Sok ezer macskás és kutyás képből megtanulja, mi különbözteti meg őket."
      },
      {
       "t": "p",
       "s": "Nézz meg egy mini gépi tanulót: a legközelebbi ismert példa alapján dönt."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "példák = [(3.5, 'macska'), (4.2, 'macska'), (12, 'kutya'), (25, 'kutya')]\n\ndef tippel(tömeg):\n    legjobb = példák[0]\n    for p in példák:\n        if abs(p[0] - tömeg) < abs(legjobb[0] - tömeg):\n            legjobb = p\n    return legjobb[1]\n\nfor t in [4, 9, 30, 2]:\n    print(t, 'kg →', tippel(t))"
      },
      {
       "t": "p",
       "s": "A 2 kg-os csivavára „macska” lesz a válasz. **A gép csak azt tudja, amit a példák mutatnak.** Ha a tanulóadat egyoldalú, a döntés igazságtalan lesz."
      },
      {
       "t": "ul",
       "s": [
        "**IoT** (dolgok internete): hálózatra kötött tárgyak, például okostermosztát.",
        "**Big Data:** olyan nagy és gyorsan keletkező adattömeg, amelyhez különleges módszerek kellenek."
       ]
      },
      {
       "t": "h",
       "s": "Beszélgető MI (chatbot)"
      },
      {
       "t": "p",
       "s": "A nyelvi modellek valószínű szöveget állítanak elő. Ezért magabiztosan **tévedhetnek** is."
      },
      {
       "t": "tipp",
       "s": "Szabály az iskolában: ellenőrizd más forrásból, ne adj meg személyes adatot, jelezd, ha használtad, és csak azt add be, amit el is tudsz magyarázni."
      }
     ],
     "gy": [
      {
       "f": "Bővítsd a példákat, hogy a 2 kg-os csivavát kutyának tippelje! Mi romlik el?",
       "m": [
        {
         "t": "p",
         "s": "Add hozzá: `(2, 'kutya')`. Most viszont a 2,2 kg-os kiscica is kutya lesz. Egy tulajdonság kevés: kellene például a marmagasság vagy a fülforma."
        }
       ]
      },
      {
       "f": "Sorolj fel három MI-t a mai napodból!",
       "m": [
        {
         "t": "p",
         "s": "Például arcfelismerő képernyőzár, videóajánló, automatikus fordító, levélszemétszűrő, útvonaltervező."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Miből tanul a gépi tanulás?",
       "v": [
        "példákból, adatokból",
        "kézzel írt szabályokból",
        "magától, adat nélkül",
        "az áramból"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mitől lehet igazságtalan egy MI?",
       "v": [
        "egyoldalú tanulóadatoktól",
        "gyors processzortól",
        "sok memóriától",
        "angol nyelvtől"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi az IoT?",
       "v": [
        "hálózatra kötött tárgyak rendszere",
        "titkosítási módszer",
        "programnyelv",
        "fájlformátum"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "gépi tanulás",
       "m": "a rendszer példákból alakít ki szabályokat"
      },
      {
       "f": "Big Data",
       "m": "hagyományos eszközökkel nehezen kezelhető, óriási adathalmaz"
      },
      {
       "f": "IoT",
       "m": "a dolgok internete: hálózatra kapcsolt eszközök"
      }
     ]
    },
    {
     "id": "titkostshashdigitlisalrs125-131",
     "cim": "Titkosítás, hash, digitális aláírás",
     "o": "125–131",
     "cel": [
      "megkülönbözteted a szimmetrikus és az aszimmetrikus titkosítást",
      "tudod, melyik kulcs mire való",
      "megérted a tanúsítvány szerepét"
     ],
     "b": [
      {
       "t": "h",
       "s": "Szimmetrikus"
      },
      {
       "t": "p",
       "s": "Ugyanaz a kulcs zár és nyit, mint a bejárati ajtónál. Gyors (például AES). Baja: hogyan juttatod el a kulcsot titokban a másikhoz?"
      },
      {
       "t": "h",
       "s": "Aszimmetrikus"
      },
      {
       "t": "p",
       "s": "Mindenkinek **két** összetartozó kulcsa van. A **nyilvánosat** bárkinek odaadhatod, a **titkosat** soha. Amit az egyikkel zártál, csak a másik nyitja."
      },
      {
       "t": "tab",
       "s": [
        [
         "Cél",
         "A küldő ezt használja",
         "A címzett ezt"
        ],
        [
         "titkosítás",
         "a **címzett nyilvános** kulcsa",
         "a saját titkos kulcsa"
        ],
        [
         "aláírás",
         "a **saját titkos** kulcsa",
         "a küldő nyilvános kulcsa"
        ]
       ]
      },
      {
       "t": "abra",
       "s": "rsa"
      },
      {
       "t": "p",
       "s": "A biztonság azon múlik, hogy két hatalmas prímszám szorzatát nagyon nehéz visszabontani."
      },
      {
       "t": "tipp",
       "s": "A gyakorlatban vegyesen: aszimmetrikusan megbeszélik a kulcsot, utána gyors szimmetrikussal megy az adat. Így működik a https is."
      },
      {
       "t": "h",
       "s": "Hash (hasító) függvény"
      },
      {
       "t": "p",
       "s": "Bármekkora adatból rövid „ujjlenyomatot” készít. Egyetlen betű változásától teljesen más lesz, és nem lehet belőle visszaszámolni az adatot. Egy egyszerű játékváltozat:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "def mini_hash(szöveg):\n    h = 7\n    for b in szöveg:\n        h = (h * 31 + ord(b)) % 1000003\n    return h\n\nprint(mini_hash('Utalj 1000 Ft-ot!'))\nprint(mini_hash('Utalj 9000 Ft-ot!'))"
      },
      {
       "t": "p",
       "s": "**Digitális aláírás:** a küldő kiszámolja az üzenet hash-ét, és a titkos kulcsával zárja. A címzett kinyitja a nyilvános kulccsal, és összeveti a saját számításával. Ha egyezik: valóban ő írta, és nem változott."
      },
      {
       "t": "h",
       "s": "Tanúsítvány"
      },
      {
       "t": "p",
       "s": "Honnan tudod, hogy a nyilvános kulcs tényleg a banké? Egy megbízható **hitelesítésszolgáltató** (CA) aláírja. Ez a tanúsítvány."
      },
      {
       "t": "hiba",
       "s": "Kinyomtatott papíron az „elektronikusan aláírva” felirat semmit sem ér: bárki rászerkesztheti. Az aláírás az eredeti fájlban ellenőrizhető."
      }
     ],
     "gy": [
      {
       "f": "András titkos levelet küld Beának, és alá is írja. Melyik négy lépésben melyik kulcs kell?",
       "m": [
        {
         "t": "p",
         "s": "1) Aláírás: András titkos. 2) Titkosítás: Bea nyilvános. 3) Bea kinyitja: Bea titkos. 4) Ellenőrzi az aláírást: András nyilvános."
        }
       ]
      },
      {
       "f": "Miért hash-t tárolnak a szerverek jelszó helyett?",
       "m": [
        {
         "t": "p",
         "s": "Ha ellopják az adatbázist, a jelszavak nem olvashatók ki belőle. Belépéskor a beírt jelszó hash-ét vetik össze a tárolttal. (Egyedi „só” hozzáadásával, hogy az azonos jelszavak hash-e is eltérjen.)"
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Titkos üzenetet küldesz Beának. Melyik kulccsal zárod?",
       "v": [
        "Bea nyilvános kulcsával",
        "a saját titkos kulcsoddal",
        "Bea titkos kulcsával",
        "a saját nyilvános kulcsoddal"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a szimmetrikus titkosítás gyenge pontja?",
       "v": [
        "a kulcs biztonságos átadása",
        "lassú",
        "két kulcs kell hozzá",
        "nem fejthető vissza"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi igaz a hash-re?",
       "v": [
        "nem számolható vissza belőle az adat",
        "kulccsal kinyitható",
        "nagyobb, mint az adat",
        "mindig ugyanaz minden adatra"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Ki írja alá a tanúsítványt?",
       "v": [
        "a hitelesítésszolgáltató",
        "a felhasználó",
        "a böngésző",
        "a látogató"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "szimmetrikus titkosítás",
       "m": "a zárás és a nyitás ugyanazzal a kulccsal történik"
      },
      {
       "f": "aszimmetrikus titkosítás",
       "m": "nyilvános és titkos kulcspárt használó eljárás"
      },
      {
       "f": "hash",
       "m": "az adat rövid, visszafejthetetlen ujjlenyomata"
      },
      {
       "f": "tanúsítvány",
       "m": "a nyilvános kulcs tulajdonosát igazoló, aláírt adat"
      }
     ]
    },
    {
     "id": "biztonsgosbngszsskommuni132-140",
     "cim": "Biztonságos böngészés és kommunikáció",
     "o": "132–140",
     "cel": [
      "kezeled a sütiket, és tudod, mit véd az inkognitó mód",
      "érted az IP-címet, a DNS-t és az e-mail útját",
      "jogtisztán használsz fel képet"
     ],
     "b": [
      {
       "t": "p",
       "s": "A **https** titkosít és igazolja a kiszolgálót, hogy útközben senki ne olvassa vagy írja át az adatot."
      },
      {
       "t": "h",
       "s": "Sütik"
      },
      {
       "t": "tab",
       "s": [
        [
         "Fajta",
         "Szerepe"
        ],
        [
         "munkamenet",
         "belépve tart, a böngésző zárásakor törlődik"
        ],
        [
         "állandó",
         "megjegyzi a beállításaidat"
        ],
        [
         "harmadik féltől",
         "több oldalon át követ, reklámhoz"
        ]
       ]
      },
      {
       "t": "p",
       "s": "**Inkognitó mód:** a saját gépeden nem marad előzmény. De a szolgáltatód, az iskola és a webhely továbbra is lát!"
      },
      {
       "t": "h",
       "s": "Számítógépek címe"
      },
      {
       "t": "p",
       "s": "Minden eszköz IP-címet kap a hálózaton. **IPv4:** négy szám 0–255 között, például 192.168.1.10. **IPv6:** hosszabb, mert az IPv4-címek elfogytak. A nevet a DNS fordítja címmé. A tartománynevet **hátulról** olvasd: gep.valami.sulihalozat.hu → .hu a legfelső szint."
      },
      {
       "t": "p",
       "s": "Parancssorban: `ping wikipedia.org` megmutatja a címet és a válaszidőt."
      },
      {
       "t": "h",
       "s": "Levél és közösség"
      },
      {
       "t": "p",
       "s": "Küldés: **SMTP**. Fogadás: **POP3** letölti, **IMAP** a szerveren tartja és szinkronizálja. Csoportos formák: fórum, blog, levelezőlista, közösségi oldal, virtuális osztályterem."
      },
      {
       "t": "h",
       "s": "Szerzői jog"
      },
      {
       "t": "p",
       "s": "A neten talált kép is valakié. Keress **Creative Commons** licencet, vagy ingyenes képtárat (Pixabay, Unsplash)."
      },
      {
       "t": "tab",
       "s": [
        [
         "Jel",
         "Jelentés"
        ],
        [
         "BY",
         "nevezd meg a szerzőt"
        ],
        [
         "NC",
         "pénzkeresésre nem használható"
        ],
        [
         "ND",
         "nem módosítható"
        ],
        [
         "SA",
         "ugyanígy oszd tovább"
        ]
       ]
      }
     ],
     "gy": [
      {
       "f": "CC BY-NC képet használnál a fizetős plakátodon. Szabad?",
       "m": [
        {
         "t": "p",
         "s": "Nem: az NC tiltja a kereskedelmi célt. Iskolai kiselőadásban viszont igen, a szerző nevével."
        }
       ]
      },
      {
       "f": "Könyvtári gépen léptél be a leveleidbe. Mire figyelsz?",
       "m": [
        {
         "t": "p",
         "s": "Inkognitó ablak, a jelszó mentését elutasítom, a végén kijelentkezem, és bezárom az ablakot."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Kitől véd az inkognitó mód?",
       "v": [
        "aki utánad ugyanazt a gépet használja",
        "az internetszolgáltatótól",
        "a webhelytől",
        "a vírusoktól"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik protokoll küldi el a levelet?",
       "v": [
        "SMTP",
        "IMAP",
        "POP3",
        "DNS"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik érvényes IPv4-cím?",
       "v": [
        "192.168.1.10",
        "300.1.2.3",
        "192.168.1",
        "hu.wikipedia.org"
       ],
       "m": "Minden szám legfeljebb 255 lehet."
      },
      {
       "t": "v",
       "k": "Mit jelent az NC?",
       "v": [
        "nem kereskedelmi",
        "nincs szerző",
        "új tartalom",
        "nem másolható"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "IP-cím",
       "m": "a hálózatra kapcsolt eszköz azonosítója"
      },
      {
       "f": "SMTP",
       "m": "a levelek küldésére szolgáló protokoll"
      },
      {
       "f": "Creative Commons",
       "m": "a felhasználást előre engedélyező licencrendszer"
      }
     ]
    }
   ]
  },
  {
   "cim": "Projekt és hálózat",
   "leckek": [
    {
     "id": "projektmunkamobileszkzkk141-146",
     "cim": "Projektmunka mobil eszközökkel",
     "o": "141–146",
     "cel": [
      "feladatokra bontasz egy projektet",
      "Trello-szerű táblával követed a munkát"
     ],
     "b": [
      {
       "t": "p",
       "s": "A **projekt** egyszeri, közös cél határidővel. A nagy cél ijesztő, a kis feladat nem: bontsd szét!"
      },
      {
       "t": "tab",
       "s": [
        [
         "Fogalom",
         "Jelentése"
        ],
        [
         "mérföldkő",
         "fontos állomás, például „kész a forgatókönyv”"
        ],
        [
         "határidő",
         "meddig kell kész lennie"
        ],
        [
         "felelős",
         "egy név, nem „majd valaki”"
        ],
        [
         "előfeltétel",
         "minek kell előbb elkészülnie"
        ],
        [
         "állapot",
         "nyitott, folyamatban, kész"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Trello"
      },
      {
       "t": "p",
       "s": "**Munkatér** → **tábla** (egy projekt) → **listák** (Teendő, Folyamatban, Kész) → **kártyák** (egy feladat). A kártyán lehet címke, tag, határidő, ellenőrzőlista, melléklet, hely. A kártyát áthúzod a következő listába."
      },
      {
       "t": "tipp",
       "s": "Egy jó kártya fél nap alatt kész, és egyértelmű: „Buszjegyárak kigyűjtése 28 főre”, nem pedig „utazás”."
      }
     ],
     "gy": [
      {
       "f": "Tervezd meg az osztálykirándulást: legalább 6 kártya felelőssel, határidővel, előfeltétellel!",
       "m": [
        {
         "t": "p",
         "s": "1) Három helyszín ajánlása (mindenki, 1. hét). 2) Szavazás (Dóri, 2. hét, előfeltétel: 1). 3) Szállásajánlatok (Máté, 3. hét, ef.: 2). 4) Utazás ára (Lili, 3. hét, ef.: 2). 5) Költségterv (Zsófi, 4. hét, ef.: 3–4). 6) Szülői engedélyek (Bence, 5. hét, ef.: 5). Mérföldkő: a szavazás eredménye."
        }
       ]
      },
      {
       "f": "A projekt közepén kiderül, hogy a videós beteg. Mit teszel?",
       "m": [
        {
         "t": "p",
         "s": "Megnézem a tábláján a kártyáit, melyik esik a kritikus sorba, átosztom, és ha kell, módosítom a határidőt, amit mindenkivel közlök."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi a mérföldkő?",
       "v": [
        "a projekt fontos állomása",
        "a leghosszabb feladat",
        "a költségvetés",
        "a csapat neve"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent, ha B előfeltétele A?",
       "v": [
        "B csak A után kezdhető",
        "A csak B után kezdhető",
        "egyszerre kell kezdeni",
        "felcserélhetők"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi felel meg egy feladatnak a Trellóban?",
       "v": [
        "kártya",
        "tábla",
        "munkatér",
        "lista"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "projekt",
       "m": "határidős, egyszeri cél eléréséért végzett közös munka"
      },
      {
       "f": "mérföldkő",
       "m": "a projekt előrehaladását jelző kiemelt esemény"
      }
     ]
    },
    {
     "id": "hlzatoksfelhszolgltatsok231-238",
     "cim": "Hálózatok és felhőszolgáltatások",
     "o": "231–238",
     "cel": [
      "ismered a hálózati eszközöket és átviteli módokat",
      "kiszámolod a letöltési időt",
      "megkülönbözteted a felhőszolgáltatások fajtáit"
     ],
     "b": [
      {
       "t": "tab",
       "s": [
        [
         "Hálózat",
         "Kiterjedés"
        ],
        [
         "PAN",
         "pár méter: Bluetooth"
        ],
        [
         "LAN",
         "épület, iskola"
        ],
        [
         "WAN",
         "ország, világ: az internet"
        ],
        [
         "Közeg",
         "Jellemző"
        ],
        [
         "csavart érpár (UTP)",
         "olcsó, 100 m-ig"
        ],
        [
         "optikai kábel",
         "fény, nagyon gyors, nagy távolságra"
        ],
        [
         "wifi",
         "kényelmes, de osztozunk rajta, a fal gyengíti"
        ],
        [
         "mobil (4G, 5G)",
         "mindenhol, adatkerettel"
        ],
        [
         "geostacionárius műhold",
         "36 000 km, ezért érezhető késleltetés"
        ]
       ]
      },
      {
       "t": "p",
       "s": "**Kapcsoló (switch):** egy hálózaton belül köt össze. **Útválasztó (router):** hálózatokat köt össze. **Hozzáférési pont (AP):** wifit ad. Az otthoni doboz általában mindhárom egyben."
      },
      {
       "t": "h",
       "s": "Bit és bájt!"
      },
      {
       "t": "p",
       "s": "A sebesség **bit**/s, a fájlméret **bájt**. 1 bájt = 8 bit. 100 Mbit/s tehát legfeljebb 12,5 MB/s."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "méret_gb = 4\nsebesség_mbit = 100\nidő = méret_gb * 1000 * 8 / sebesség_mbit\nprint(idő, 'másodperc, azaz', round(idő / 60, 1), 'perc')"
      },
      {
       "t": "h",
       "s": "Felhőfajták"
      },
      {
       "t": "tab",
       "s": [
        [
         "Név",
         "Mit bérelsz?",
         "Példa"
        ],
        [
         "IaaS",
         "gépet, tárhelyet",
         "virtuális szerver"
        ],
        [
         "PaaS",
         "fejlesztői környezetet",
         "webalkalmazás futtatása"
        ],
        [
         "SaaS",
         "kész programot",
         "online levelezés, dokumentumok"
        ]
       ]
      },
      {
       "t": "tipp",
       "s": "A szinkronizálás nem biztonsági mentés! Ha letörlöd a fájlt a telefonodon, a felhőből is eltűnik."
      }
     ],
     "gy": [
      {
       "f": "Mennyi idő alatt jön le egy 1,5 GB-os film 50 Mbit/s-mal?",
       "m": [
        {
         "t": "p",
         "s": "1,5 · 8000 = 12 000 Mbit; 12 000 / 50 = **240 s = 4 perc** (a gyakorlatban kicsit több)."
        }
       ]
      },
      {
       "f": "A szobádban lassú a wifi, a router mellett gyors. Három ötlet?",
       "m": [
        {
         "t": "p",
         "s": "Középre, magasra tenni a routert; 5 GHz helyett távolra a 2,4 GHz-es sávot választani; kábellel vagy hálós (mesh) rendszerrel bővíteni."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "be",
       "k": "Hány MB/s a 80 Mbit/s?",
       "v": [
        "10",
        "10 MB/s"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik eszköz köt össze két különböző hálózatot?",
       "v": [
        "router",
        "switch",
        "monitor",
        "AP"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért késik a műholdas net?",
       "v": [
        "nagy távolságot tesz meg a jel",
        "kevés a műhold neve",
        "sok a felhő",
        "lassú a fény a kábelben"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Az online dokumentumszerkesztő melyik kategória?",
       "v": [
        "SaaS",
        "IaaS",
        "PaaS",
        "LAN"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "router",
       "m": "hálózatok között adatot továbbító eszköz"
      },
      {
       "f": "sávszélesség",
       "m": "az időegység alatt átvihető adat mennyisége"
      },
      {
       "f": "SaaS",
       "m": "szolgáltatásként, telepítés nélkül használt szoftver"
      }
     ]
    }
   ]
  },
  {
   "cim": "Python: típusalgoritmusok és fájlok",
   "leckek": [
    {
     "id": "ismtlsanyelvsazegyszeral147-160",
     "cim": "Ismétlés: a nyelv és az egyszerű algoritmusok",
     "o": "147–160",
     "cel": [
      "magabiztosan használod a ciklusokat, listákat, függvényeket",
      "felidézed a hat egyszerű típusalgoritmust"
     ],
     "b": [
      {
       "t": "kod",
       "ny": "py",
       "s": "hónapok_napjai = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]\nprint('Az év hossza:', sum(hónapok_napjai))\n\nfor i, nap in enumerate(hónapok_napjai):\n    if nap == 28:\n        print('28 napos:', i + 1, '. hónap')\n        break\n\ndb = 0\nfor nap in hónapok_napjai:\n    if nap == 30:\n        db += 1\nprint('30 napos hónapok:', db)"
      },
      {
       "t": "abra",
       "s": "tipus"
      },
      {
       "t": "h",
       "s": "A while és a None együtt"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "válasz = None\nwhile válasz != 30:\n    válasz = int(input('Hány évig tartott a harmincéves háború? '))\nprint('Úgy van!')"
      },
      {
       "t": "p",
       "s": "A `None` kezdőérték miatt a ciklusba biztosan belépünk."
      },
      {
       "t": "h",
       "s": "Eldöntés tömören"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "napok = [31, 28, 31, 30]\ni = 0\nwhile i < len(napok) and napok[i] != 28:\n    i += 1\nvan = i < len(napok)\nprint(van, i)"
      },
      {
       "t": "p",
       "s": "A feltétel sorrendje fontos: előbb azt nézzük, van-e még elem, különben túlindexelünk."
      },
      {
       "t": "tab",
       "s": [
        [
         "Feladat",
         "Algoritmus",
         "Rövid forma"
        ],
        [
         "összeg",
         "sorozatszámítás",
         "sum()"
        ],
        [
         "van-e?",
         "eldöntés",
         "in"
        ],
        [
         "hol van?",
         "kiválasztás",
         "index()"
        ],
        [
         "van-e, és hol?",
         "keresés",
         "in, majd index()"
        ],
        [
         "hány van?",
         "megszámolás",
         "count()"
        ],
        [
         "legnagyobb",
         "maximumkiválasztás",
         "max()"
        ]
       ]
      }
     ],
     "gy": [
      {
       "f": "Szökőév-e? Osztható 4-gyel, de 100-zal nem, kivéve ha 400-zal igen.",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "def szökőév(év):\n    return év % 4 == 0 and év % 100 != 0 or év % 400 == 0\n\nfor é in [1900, 2000, 2024, 2027]:\n    print(é, szökőév(é))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "def szökőév(év):\n    ",
        "t": [
         {
          "ki": [
           "false"
          ],
          "nem": [
           "true"
          ],
          "hiv": "print(szökőév(1900))"
         },
         {
          "ki": [
           "true"
          ],
          "nem": [
           "false"
          ],
          "hiv": "print(szökőév(2000))"
         },
         {
          "ki": [
           "true"
          ],
          "nem": [
           "false"
          ],
          "hiv": "print(szökőév(2024))"
         },
         {
          "ki": [
           "false"
          ],
          "nem": [
           "true"
          ],
          "hiv": "print(szökőév(2027))"
         }
        ],
        "n": "A függvény adjon vissza True vagy False értéket!"
       }
      },
      {
       "f": "Írd meg a 3 kismalac házát kétdimenziós listával, és írd ki, kié a tégla!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "malacok = [['Szundi', 'szalma'], ['Kuka', 'fa'], ['Okos', 'tégla']]\nfor név, anyag in malacok:\n    if anyag == 'tégla':\n        print(név)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "malacok = [['Szundi', 'szalma'], ['Kuka', 'fa'], ['Okos', 'tégla']]\n",
        "t": [
         {
          "ki": [
           "Okos"
          ],
          "nem": [
           "Szundi",
           "Kuka"
          ]
         }
        ]
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Melyik algoritmus: „Hányadik hónap 28 napos?” (biztosan van)",
       "v": [
        "kiválasztás",
        "megszámolás",
        "összegzés",
        "eldöntés"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért előbb `i < len(lista)` a while feltételében?",
       "v": [
        "hogy ne indexeljünk túl",
        "szebb így",
        "gyorsabb a nagyobb lista",
        "mindegy a sorrend"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad a `[31, 28, 31].count(31)`?",
       "v": [
        "2",
        "31",
        "0",
        "62"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mennyi sum([31, 28, 31])?",
       "v": [
        "90"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "rövidzár-kiértékelés",
       "m": "az and jobb oldala nem fut le, ha a bal oldal hamis"
      }
     ]
    },
    {
     "id": "2dlistkssztrakelemzse161-166",
     "cim": "2D-listák és szótárak elemzése",
     "o": "161–166",
     "cel": [
      "soronként és oszloponként összesítesz",
      "szótárlistában keresel, átlagolsz feltétellel"
     ],
     "b": [
      {
       "t": "kod",
       "ny": "py",
       "s": "hiányzások = [\n    [2, 0, 1, 3, 0],\n    [0, 0, 0, 0, 0],\n    [1, 4, 0, 2, 2],\n    [0, 1, 0, 0, 0],\n]\nösszes = 0\nfor hét in hiányzások:\n    összes += sum(hét)\nprint('Összesen:', összes)\n\nfor i in range(len(hiányzások)):\n    if sum(hiányzások[i]) == 0:\n        print('Hiányzásmentes a(z)', i + 1, '. hét')\n\nhétfő = kedd = 0\nfor hét in hiányzások:\n    hétfő += hét[0]\n    kedd += hét[1]\nprint('hétfő:', hétfő, 'kedd:', kedd)"
      },
      {
       "t": "h",
       "s": "Szótárlista: hegycsúcsok"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "csúcsok = [\n    {'név': 'Kékes', 'hegység': 'Mátra', 'magasság': 1014},\n    {'név': 'Galya-tető', 'hegység': 'Mátra', 'magasság': 964},\n    {'név': 'Szilvási-kő', 'hegység': 'Bükk', 'magasság': 961},\n    {'név': 'Istállós-kő', 'hegység': 'Bükk', 'magasság': 959},\n]\nösszeg = db = 0\nfor cs in csúcsok:\n    if cs['hegység'] == 'Mátra':\n        összeg += cs['magasság']\n        db += 1\nprint('Mátra átlaga:', összeg / db)\n\nlegjobb = None\nfor cs in csúcsok:\n    if cs['hegység'] == 'Bükk' and (legjobb is None or cs['magasság'] > legjobb['magasság']):\n        legjobb = cs\nprint('A Bükk legmagasabbja:', legjobb['név'])"
      },
      {
       "t": "hiba",
       "s": "Feltételes átlagnál nem jó a `len(csúcsok)`: csak azokat számold, amelyeket össze is adtál."
      },
      {
       "t": "tipp",
       "s": "Maximumnál érdemes az **egész objektumot** megjegyezni, nem csak a számot. Így a neve is megvan."
      }
     ],
     "gy": [
      {
       "f": "Melyik héten volt a legtöbb hiányzás a fenti táblában?",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "h = [[2, 0, 1, 3, 0], [0, 0, 0, 0, 0], [1, 4, 0, 2, 2], [0, 1, 0, 0, 0]]\nlegjobb = 0\nfor i in range(len(h)):\n    if sum(h[i]) > sum(h[legjobb]):\n        legjobb = i\nprint(legjobb + 1, '. hét,', sum(h[legjobb]), 'hiányzás')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "h = [[2, 0, 1, 3, 0], [0, 0, 0, 0, 0], [1, 4, 0, 2, 2], [0, 1, 0, 0, 0]]\n",
        "t": [
         {
          "ki": [
           3,
           9
          ]
         }
        ],
        "n": "Írd ki a hét sorszámát (1-től) és a hiányzások számát!"
       }
      },
      {
       "f": "Van-e 1000 méternél magasabb csúcs a listában?",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "csúcsok = [{'név': 'Kékes', 'm': 1014}, {'név': 'Galya-tető', 'm': 964}]\nvan = False\nfor cs in csúcsok:\n    if cs['m'] > 1000:\n        van = True\n        break\nprint(van)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "csúcsok = [{'név': 'Kékes', 'm': 1014}, {'név': 'Galya-tető', 'm': 964}]\n",
        "t": [
         {
          "ki": [
           "true"
          ],
          "nem": [
           "false"
          ]
         }
        ],
        "n": "A kiírás True vagy False legyen!"
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Feltételes átlagnál mivel osztasz?",
       "v": [
        "a feltételnek megfelelők számával",
        "a lista hosszával",
        "100-zal",
        "a legnagyobb elemmel"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért hasznos None-nal indítani a maximumot?",
       "v": [
        "akkor is jó, ha az első elem nem felel meg",
        "gyorsabb",
        "rövidebb",
        "kötelező"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent hét[1], ha hét = [2, 0, 1, 3, 0]?",
       "v": [
        "a keddi hiányzás",
        "a hétfői hiányzás",
        "az összeg",
        "a hét száma"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "szótárlista",
       "m": "szótárakból álló lista, minden elem egy objektum leírása"
      }
     ]
    },
    {
     "id": "fjlkezels167-172",
     "cim": "Fájlkezelés",
     "o": "167–172",
     "cel": [
      "szövegfájlt olvasol be és dolgozol fel",
      "fájlba írsz"
     ],
     "b": [
      {
       "t": "p",
       "s": "A változók a program végén eltűnnek (kérészéletűek). A fájl megmarad. Itt az allatok.txt már elérhető, próbáld ki!"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "with open('allatok.txt') as forrásfájl:\n    for sor in forrásfájl:\n        print(sor.strip())"
      },
      {
       "t": "ul",
       "s": [
        "`open` megnyit, a `with` a végén magától bezár.",
        "A sor végén láthatatlan sorvége jel van, a `strip()` leszedi."
       ]
      },
      {
       "t": "h",
       "s": "Beolvasás adatszerkezetbe"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "állatok = []\nwith open('allatok.txt') as forrásfájl:\n    for sor in forrásfájl:\n        név, faj, kor = sor.strip().split()\n        állatok.append({'név': név, 'faj': faj, 'kor': int(kor)})\nprint(állatok[0])\nprint(len(állatok), 'állat')"
      },
      {
       "t": "tab",
       "s": [
        [
         "Ha így tagolt",
         "így darabold"
        ],
        [
         "szóköz vagy tabulátor",
         "`split()`"
        ],
        [
         "pontosvessző",
         "`split(';')`"
        ],
        [
         "vessző és szóköz",
         "`split(', ')`"
        ]
       ]
      },
      {
       "t": "hiba",
       "s": "A fájlból **minden szöveg**. Szám nélkül a `'12' < '4'` igaz lesz, mert betűrendben hasonlít. Ezért kell az `int()`."
      },
      {
       "t": "h",
       "s": "Írás"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "with open('eredmeny.txt', 'w') as célfájl:\n    print('Első sor', file=célfájl)\n    print('Második sor', file=célfájl)"
      },
      {
       "t": "tab",
       "s": [
        [
         "Mód",
         "Jelentés"
        ],
        [
         "`'r'`",
         "olvasás (alap)"
        ],
        [
         "`'w'`",
         "írás, **felülírja** a régit"
        ],
        [
         "`'a'`",
         "hozzáfűz a végéhez"
        ]
       ]
      },
      {
       "t": "tipp",
       "s": "Saját gépeden ékezetes fájlhoz add meg a kódolást: `open('adat.txt', encoding='utf-8')`."
      }
     ],
     "gy": [
      {
       "f": "Melyik a legöregebb állat? Az eredményt írd fájlba!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "állatok = []\nwith open('allatok.txt') as f:\n    for sor in f:\n        adat = sor.strip().split()\n        adat[2] = int(adat[2])\n        állatok.append(adat)\nlegöregebb = állatok[0]\nfor á in állatok:\n    if á[2] > legöregebb[2]:\n        legöregebb = á\nwith open('legoregebb.txt', 'w') as cél:\n    print(legöregebb[0], legöregebb[2], file=cél)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           "[legoregebb.txt",
           "Lakli"
          ],
          "nem": [
           "Hektor"
          ]
         }
        ],
        "n": "A célfájl neve: legoregebb.txt. Az allatok.txt már elérhető."
       }
      },
      {
       "f": "Hány malac van, és mennyi az átlagéletkoruk?",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "db = összeg = 0\nwith open('allatok.txt') as f:\n    for sor in f:\n        név, faj, kor = sor.strip().split()\n        if faj == 'malac':\n            db += 1\n            összeg += int(kor)\nprint(db, round(összeg / db, 2))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           3,
           1.67
          ]
         }
        ],
        "n": "Az átlagot két tizedesre kerekítsd!"
       }
      }
     ],
     "k": [
      {
       "t": "be",
       "k": "Hogy hívják a legöregebb állatot? Futtasd le a feladatot!",
       "v": [
        "Lakli"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit csinál a 'w' mód a meglévő fájllal?",
       "v": [
        "felülírja",
        "hozzáír",
        "megnyitja olvasásra",
        "átnevezi"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért kell a strip()?",
       "v": [
        "leszedi a sorvége jelet",
        "számmá alakít",
        "feldarabol",
        "bezárja a fájlt"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mire jó a with?",
       "v": [
        "magától bezárja a fájlt",
        "gyorsítja az olvasást",
        "titkosít",
        "új ablakot nyit"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "fájlobjektum",
       "m": "a megnyitott fájlt képviselő objektum a programban"
      },
      {
       "f": "strip",
       "m": "a szöveg elejéről és végéről leszedi a szóközöket, sorvégjelet"
      }
     ]
    },
    {
     "id": "msolskivlogatssztvlogats173-189",
     "cim": "Másolás, kiválogatás, szétválogatás",
     "o": "173–189",
     "cel": [
      "új listát állítasz elő régiből",
      "felismered a négy összetett műveletet",
      "megoldasz egy érettségi jellegű feladatsort"
     ],
     "b": [
      {
       "t": "p",
       "s": "Az eddigi algoritmusok egy értéket adtak. Az **összetettek** egy sorozatból új sorozatot."
      },
      {
       "t": "tab",
       "s": [
        [
         "Név",
         "Mit csinál?",
         "Elemszám"
        ],
        [
         "másolás",
         "minden elemet átalakít",
         "ugyanannyi"
        ],
        [
         "kiválogatás",
         "csak a megfelelőket tartja meg",
         "kevesebb vagy egyenlő"
        ],
        [
         "szétválogatás",
         "kettő vagy több listába osztja",
         "összesen ugyanannyi"
        ]
       ]
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "bevételek = [120, 80, 250, 95]\nadózott = []\nfor b in bevételek:\n    adózott.append(round(b * 0.6))\nprint('másolás:', adózott)\n\njó = []\nfor b in bevételek:\n    if b >= 100:\n        jó.append(b)\nprint('kiválogatás:', jó)\n\nkicsi, nagy = [], []\nfor b in bevételek:\n    if b < 100:\n        kicsi.append(b)\n    else:\n        nagy.append(b)\nprint('szétválogatás:', kicsi, nagy)"
      },
      {
       "t": "p",
       "s": "A Python rövid alakja a **listaértelmezés**: `[b * 0.6 for b in bevételek if b >= 100]`."
      },
      {
       "t": "h",
       "s": "Hamupipőke a tanyán: ki milyen oltást kap?"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "veszettség, parvo = [], []\nwith open('allatok.txt') as f:\n    for sor in f:\n        név, faj, kor = sor.strip().split()\n        if faj in ['kutya', 'macska']:\n            veszettség.append(név)\n        if faj == 'kutya':\n            parvo.append(név)\nprint('Veszettség:', ', '.join(veszettség))\nprint('Parvovírus:', ', '.join(parvo))"
      },
      {
       "t": "p",
       "s": "Itt két külön `if` van, nem `elif`, mert egy kutya **mindkét** listába kerül."
      },
      {
       "t": "h",
       "s": "Szépen igazított kiírás: f-string"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "for név, kor in [('Totyak', 1), ('Lakli', 12)]:\n    print(f'{név:<10}|{kor:>4} éves')\nprint(f'{3.14159:.2f}')"
      },
      {
       "t": "p",
       "s": "`<` balra, `>` jobbra, `^` középre; a szám a szélesség; `.2f` két tizedes."
      }
     ],
     "gy": [
      {
       "f": "A tura.txt 3 percenként mért magasságokat tartalmaz vesszővel elválasztva. Írd ki az első 10 változást: fel, le vagy szint!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "with open('tura.txt') as f:\n    m = [int(x) for x in f.read().split(',')]\nváltozás = []\nfor i in range(1, len(m)):\n    if m[i] > m[i - 1]:\n        változás.append('fel')\n    elif m[i] < m[i - 1]:\n        változás.append('le')\n    else:\n        változás.append('szint')\nprint(változás[:10])\nprint('Emelkedő szakaszok:', változás.count('fel'))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           "fel",
           "le",
           "le",
           "fel",
           "fel",
           "fel",
           "le",
           "le",
           "le",
           "le"
          ],
          "sor": 1
         }
        ],
        "n": "A „fel”, „le”, „szint” szavakat használd!"
       }
      },
      {
       "f": "Írj eszperente-fordítót: minden magánhangzóból e legyen!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "mondat = input('Mondat: ')\núj = ''\nfor b in mondat:\n    if b in 'aáéiíoóöőuúüű':\n        új += 'e'\n    elif b in 'AÁÉIÍOÓÖŐUÚÜŰ':\n        új += 'E'\n    else:\n        új += b\nprint(új)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "kutya"
          ],
          "ki": [
           "ketye"
          ]
         },
         {
          "be": [
           "Alma a fa alatt"
          ],
          "ki": [
           "elme e fe elett"
          ]
         }
        ],
        "n": "A nagybetűből nagy E legyen!"
       }
      },
      {
       "f": "Hajónapló: a sorok „irány-távolság” alakúak. Döntsd el két egymás utáni irányból, jobbra (J) vagy balra (B) fordult-e a hajó!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "irányok = []\nwith open('hajonaplo.txt') as f:\n    for sor in f:\n        irányok.append(int(sor.strip().split('-')[0]))\nfor i in range(1, len(irányok)):\n    d = (irányok[i] - irányok[i - 1] + 360) % 360\n    if d == 0:\n        ford = 'egyenes'\n    elif d < 180:\n        ford = 'J'\n    elif d > 180:\n        ford = 'B'\n    else:\n        ford = 'J vagy B'\n    print(irányok[i - 1], ford, irányok[i])"
        },
        {
         "t": "p",
         "s": "A 360-as maradék miatt a 349 → 17 fok fordulás is jól jön ki."
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           "107 j 109",
           "109 j 210",
           "210 b 202",
           "202 j 349",
           "349 j 17"
          ],
          "sor": 1
         }
        ],
        "n": "Soronként a J vagy a B betűt írd a két irány közé, például: 107 J 109"
       }
      },
      {
       "f": "Összefoglaló: melyik állatfajból mennyi van? Írd ki fajonként igazítva!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "db = {}\nwith open('allatok.txt') as f:\n    for sor in f:\n        faj = sor.strip().split()[1]\n        db[faj] = db.get(faj, 0) + 1\nfor faj, n in db.items():\n    print(f'{faj:<14}{n:>3}')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           "kacsa",
           2,
           "szarvasmarha",
           1
          ]
         },
         {
          "ki": [
           "malac",
           3,
           "macska"
          ]
         }
        ],
        "n": "Soronként a faj és a darabszám."
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "„Írjuk ki minden termék bruttó árát!” Melyik algoritmus?",
       "v": [
        "másolás",
        "kiválogatás",
        "eldöntés",
        "szétválogatás"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért nem elif van az oltásoknál?",
       "v": [
        "egy állat több listába is kerülhet",
        "gyorsabb",
        "nincs elif a Pythonban",
        "hibát adna"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad: `[x for x in [1, 5, 8] if x > 4]`?",
       "v": [
        "[5, 8]",
        "[1]",
        "[1, 5, 8]",
        "2"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hogyan írsz ki 2 tizedesjegyet?",
       "v": [
        "`f'{x:.2f}'`",
        "`f'{x:2}'`",
        "`round(x)`",
        "`x.2f`"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "kiválogatás",
       "m": "a feltételnek megfelelő elemek új sorozatba gyűjtése"
      },
      {
       "f": "szétválogatás",
       "m": "a sorozat elemeinek több sorozatba osztása"
      },
      {
       "f": "f-string",
       "m": "f betűvel kezdett szöveg, amelybe {} között kifejezés írható"
      }
     ]
    },
    {
     "id": "rendezsmetszetuni190-196",
     "cim": "Rendezés, metszet, unió",
     "o": "190–196",
     "cel": [
      "megérted a cserés rendezést, és használod a beépítettet",
      "két listából metszetet, uniót képzel"
     ],
     "b": [
      {
       "t": "abra",
       "s": "rendezes"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "t = [5, 2, 8, 1, 4]\nfor i in range(len(t) - 1):\n    for j in range(i + 1, len(t)):\n        if t[j] < t[i]:\n            t[i], t[j] = t[j], t[i]\nprint(t)"
      },
      {
       "t": "p",
       "s": "A gyakorlatban a beépítettet használjuk:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "számok = [5, 2, 8, 1]\nprint(sorted(számok))\nprint(sorted(számok, reverse=True))\nprint(számok)\nszámok.sort()\nprint(számok)"
      },
      {
       "t": "p",
       "s": "`sorted(lista)` **új** listát ad, az eredeti marad. `lista.sort()` **helyben** rendez, és None-t ad vissza."
      },
      {
       "t": "hiba",
       "s": "`számok = számok.sort()` után a változóban None lesz, elveszett a lista!"
      },
      {
       "t": "h",
       "s": "Összetett adat rendezése"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "kedvencek = [['Lakli', 'kutya', 12], ['Zokni', 'macska', 3], ['Hektor', 'kutya', 4]]\nfor k in sorted(kedvencek, key=lambda x: x[2]):\n    print(k[0], k[2])"
      },
      {
       "t": "p",
       "s": "A `key` mondja meg, mi alapján. A `lambda x: x[2]` névtelen függvény: az elem 2-es indexű része."
      },
      {
       "t": "tipp",
       "s": "Ékezetes nevek sorrendje: a gép kódszám szerint rendez, ezért az „Á” a „Z” mögé kerül. Az ábécérendhez külön beállítás (locale) kell."
      },
      {
       "t": "h",
       "s": "Metszet és unió"
      },
      {
       "t": "abra",
       "s": "halmaz"
      },
      {
       "t": "p",
       "s": "Hol szállhatok át? A két járat közös megállói:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "villamos = ['Kiss u.', 'Piros tér', 'Puccos u.', 'Remegő-erdő']\nbusz = ['Nagy u.', 'Puccos u.', 'Remegő-erdő', 'Pöszke-liget']\nátszállás = []\nfor m in villamos:\n    if m in busz and m not in átszállás:\n        átszállás.append(m)\nprint(átszállás)\nprint(set(villamos) & set(busz))\nprint(len(set(villamos) | set(busz)), 'különböző megálló')"
      },
      {
       "t": "p",
       "s": "A **halmaz** (set) minden elemet egyszer tárol, és nincs sorrendje."
      }
     ],
     "gy": [
      {
       "f": "Írd ki az állatokat kor szerint csökkenő sorrendben!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "állatok = []\nwith open('allatok.txt') as f:\n    for sor in f:\n        név, faj, kor = sor.strip().split()\n        állatok.append([név, faj, int(kor)])\nfor á in sorted(állatok, key=lambda x: x[2], reverse=True):\n    print(f'{á[2]:>3} {á[0]} ({á[1]})')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           "Lakli",
           "Nyeldekel",
           "Hektor",
           "Puha",
           "Nyakas",
           "Totyak"
          ],
          "sor": 1
         }
        ]
       }
      },
      {
       "f": "Hány különböző állatfaj van a fájlban?",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "fajok = set()\nwith open('allatok.txt') as f:\n    for sor in f:\n        fajok.add(sor.split()[1])\nprint(len(fajok))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           9
          ]
         }
        ]
       }
      }
     ],
     "k": [
      {
       "t": "be",
       "k": "Hány összehasonlítás kell 6 elem egyszerű cserés rendezéséhez?",
       "v": [
        "15"
       ],
       "m": "5 + 4 + 3 + 2 + 1."
      },
      {
       "t": "v",
       "k": "Mit ad vissza a lista.sort()?",
       "v": [
        "None-t",
        "a rendezett listát",
        "az elemszámot",
        "az első elemet"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent az A & B halmazoknál?",
       "v": [
        "a közös elemeket",
        "az összes elemet",
        "az A-beli többletet",
        "az elemek összegét"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mire jó a key paraméter?",
       "v": [
        "megadja, mi alapján rendezzen",
        "jelszót ad",
        "fordít a sorrenden",
        "szűr"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "cserés rendezés",
       "m": "az elemek páronkénti összehasonlításán és cseréjén alapuló rendezés"
      },
      {
       "f": "metszet",
       "m": "a mindkét halmazban szereplő elemek"
      },
      {
       "f": "unió",
       "m": "a legalább egyik halmazban szereplő elemek"
      },
      {
       "f": "lambda",
       "m": "névtelen, egysoros függvény"
      }
     ]
    }
   ]
  },
  {
   "cim": "Python: objektumok és ablakok",
   "leckek": [
    {
     "id": "osztlyoksobjektumok197-213",
     "cim": "Osztályok és objektumok",
     "o": "197–213",
     "cel": [
      "saját osztályt írsz tulajdonságokkal és tagfüggvényekkel",
      "átalakítod a csoportnaplót objektumorientálttá"
     ],
     "b": [
      {
       "t": "p",
       "s": "Az **osztály** a tervrajz, az **objektum** a kész ház. Egy tervrajzból sok ház építhető, mindegyik más színű lehet."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "class Macska:\n    def __init__(self, név, tömeg):\n        self.név = név\n        self.tömeg = tömeg\n\n    def nyávog(self):\n        print(self.név + ': Nyaú!')\n\n    def eszik(self, gramm):\n        self.tömeg += gramm\n\ncs = Macska('Csilus', 3652)\nz = Macska('Zokni', 4003)\ncs.nyávog()\ncs.eszik(25)\nprint(cs.tömeg, z.tömeg)"
      },
      {
       "t": "ul",
       "s": [
        "`__init__`: a **konstruktor**, létrehozáskor magától lefut.",
        "`self`: „én magam”, az az objektum, amelyikkel épp dolgozunk. Híváskor nem kell megadni.",
        "`self.tömeg`: **tulajdonság** (adat). `eszik()`: **tagfüggvény** (művelet)."
       ]
      },
      {
       "t": "p",
       "s": "Cs evett, Z nem: a két objektum adatai függetlenek."
      },
      {
       "t": "hiba",
       "s": "Ha a metódusból kimarad a self, ezt kapod: TypeError … takes 0 positional arguments but 1 was given."
      },
      {
       "t": "h",
       "s": "Csoportnapló"
      },
      {
       "t": "p",
       "s": "A naplo.txt egy sora: `Nagy Cikornya, 11zs, 5 4 5 3 2 4t …`. A „t” témazárót jelent, az duplán számít."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "class Diák:\n    def __init__(self, sor):\n        név, osztály, jegyek = sor.strip().split(', ')\n        self.név = név\n        self.osztály = osztály\n        self.rendes = []\n        self.témazáró = []\n        for j in jegyek.split():\n            if j[-1] == 't':\n                self.témazáró.append(int(j[0]))\n            else:\n                self.rendes.append(int(j))\n\n    def évfolyam(self):\n        return int(self.osztály[:2])\n\n    def átlag(self):\n        összeg = sum(self.rendes) + 2 * sum(self.témazáró)\n        db = len(self.rendes) + 2 * len(self.témazáró)\n        return összeg / db\n\ndiákok = []\nwith open('naplo.txt') as f:\n    for sor in f:\n        diákok.append(Diák(sor))\nfor d in diákok:\n    print(f'{d.név:<26}{d.osztály:<6}{d.átlag():.2f}')"
      },
      {
       "t": "p",
       "s": "Nézd meg, milyen egyszerű lett a főprogram: a számolás részleteit az osztály elrejti. Ez az **egységbezárás**."
      },
      {
       "t": "tipp",
       "s": "Az `évfolyam()` egész számot ad, ezért `== 11`-gyel hasonlítsd, ne `== '11'`-gyel. Szám és szöveg sosem egyenlő, és hibaüzenetet sem kapsz!"
      }
     ],
     "gy": [
      {
       "f": "Írj Téglalap osztályt kerület és terület tagfüggvénnyel!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "class Téglalap:\n    def __init__(self, a, b):\n        self.a = a\n        self.b = b\n\n    def kerület(self):\n        return 2 * (self.a + self.b)\n\n    def terület(self):\n        return self.a * self.b\n\nt = Téglalap(3, 5)\nprint(t.kerület(), t.terület())"
        }
       ],
       "e": {
        "ny": "py",
        "k": "class Téglalap:\n    def __init__(self, a, b):\n        ",
        "t": [
         {
          "ki": [
           16,
           15
          ],
          "hiv": "_t = Téglalap(3, 5)\nprint(_t.kerület(), _t.terület())",
          "sor": 1
         },
         {
          "ki": [
           24,
           20
          ],
          "hiv": "_t = Téglalap(10, 2)\nprint(_t.kerület(), _t.terület())",
          "sor": 1
         }
        ],
        "n": "Az osztály neve Téglalap, a konstruktor paraméterei a és b, a tagfüggvények neve kerület és terület."
       }
      },
      {
       "f": "Írj Persely osztályt! Lehessen beletenni és kivenni, de minuszba ne mehessen.",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "class Persely:\n    def __init__(self):\n        self.egyenleg = 0\n\n    def betesz(self, ft):\n        self.egyenleg += ft\n\n    def kivesz(self, ft):\n        if ft > self.egyenleg:\n            print('Nincs ennyi!')\n            return False\n        self.egyenleg -= ft\n        return True\n\np = Persely()\np.betesz(500)\np.kivesz(200)\np.kivesz(1000)\nprint(p.egyenleg)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "class Persely:\n    def __init__(self):\n        self.egyenleg = 0\n",
        "t": [
         {
          "ki": [
           300
          ],
          "hiv": "_p = Persely()\n_p.betesz(500)\n_p.kivesz(200)\nprint(_p.egyenleg)"
         },
         {
          "ki": [
           500
          ],
          "nem": [
           -500
          ],
          "hiv": "_p = Persely()\n_p.betesz(500)\n_p.kivesz(1000)\nprint(_p.egyenleg)"
         }
        ],
        "n": "Az osztály neve Persely, a tagfüggvényeké betesz és kivesz, a tulajdonságé egyenleg."
       }
      },
      {
       "f": "Bővítsd a Diák osztályt év végi jeggyel! 1,7-ig 1-es, 4,5-től 5-ös, közte kerekítés.",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "def év_végi(átlag):\n    if átlag <= 1.7:\n        return 1\n    if átlag >= 4.5:\n        return 5\n    return int(átlag + 0.5)\n\nfor á in [1.6, 2.5, 3.4, 4.6]:\n    print(á, év_végi(á))"
        },
        {
         "t": "p",
         "s": "Tagfüggvényként `def év_végi(self):`, és az első sora `átlag = self.átlag()`. A Python `round(2.5)` eredménye 2 lenne (a páros felé kerekít), ezért adunk hozzá 0,5-öt."
        }
       ],
       "e": {
        "ny": "py",
        "k": "def év_végi(átlag):\n    ",
        "t": [
         {
          "ki": [
           1
          ],
          "hiv": "print(év_végi(1.6))"
         },
         {
          "ki": [
           2
          ],
          "hiv": "print(év_végi(1.8))"
         },
         {
          "ki": [
           3
          ],
          "hiv": "print(év_végi(2.5))"
         },
         {
          "ki": [
           3
          ],
          "hiv": "print(év_végi(3.4))"
         },
         {
          "ki": [
           5
          ],
          "hiv": "print(év_végi(4.5))"
         },
         {
          "ki": [
           4
          ],
          "hiv": "print(év_végi(4.4))"
         }
        ],
        "n": "Itt elég egy önálló függvény: év_végi(átlag)."
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi a self?",
       "v": [
        "az aktuális objektum",
        "az osztály neve",
        "egy modul",
        "a főprogram"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mikor fut le az __init__?",
       "v": [
        "az objektum létrehozásakor",
        "a program végén",
        "minden tagfüggvény előtt",
        "csak ha meghívod"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi az osztály és az objektum viszonya?",
       "v": [
        "tervrajz és a belőle készült darab",
        "két név ugyanarra",
        "az objektum tartalmazza az osztályt",
        "nincs köztük kapcsolat"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mennyi az átlag, ha a jegyek: 4, 2 és egy 5-ös témazáró (duplán számít)?",
       "v": [
        "4",
        "4,0"
       ],
       "m": "(4 + 2 + 5 + 5) / 4 = 4."
      }
     ],
     "sz": [
      {
       "f": "osztály",
       "m": "az objektumok közös tervrajza: tulajdonságok és műveletek"
      },
      {
       "f": "objektum (példány)",
       "m": "az osztály alapján létrehozott konkrét egyed"
      },
      {
       "f": "konstruktor",
       "m": "az objektumot kezdőértékekkel ellátó __init__ függvény"
      },
      {
       "f": "egységbezárás",
       "m": "az adatok és a rajtuk végzett műveletek egy egységben tartása"
      }
     ]
    },
    {
     "id": "kulcsszavasparamtereksmo214-217",
     "cim": "Kulcsszavas paraméterek és modulok",
     "o": "214–217",
     "cel": [
      "alapértelmezett és kulcsszavas paramétert használsz",
      "saját modult írsz és importálsz"
     ],
     "b": [
      {
       "t": "kod",
       "ny": "py",
       "s": "def köszön(hogyan='Szia,', kinek='Világ'):\n    return hogyan + ' ' + kinek + '!'\n\nprint(köszön())\nprint(köszön('Szevasz,', 'Tavasz'))\nprint(köszön(kinek='Panna'))\nprint(köszön(kinek='Panna', hogyan='Helló,'))"
      },
      {
       "t": "ul",
       "s": [
        "**Helyzeti paraméter:** a sorrend számít.",
        "**Kulcsszavas:** névvel adod meg, a sorrend mindegy.",
        "**Alapértelmezett érték:** ha nem adsz meg mást."
       ]
      },
      {
       "t": "p",
       "s": "Ezt már használtad: `print('a', 'b', sep='-', end='')`."
      },
      {
       "t": "hiba",
       "s": "Kulcsszavas után nem jöhet helyzeti: `köszön(kinek='Panna', 'Helló,')` szintaktikai hiba."
      },
      {
       "t": "h",
       "s": "Modul"
      },
      {
       "t": "p",
       "s": "A modul egy Python-fájl, amelyet más programok is használhatnak. A tankönyv beka.py modulja itt is elérhető:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "import beka\n\nprint(len(beka.békák), 'békafaj')\nkedvenc = beka.Béka()\nprint(kedvenc.faj, '–', kedvenc.hangot_ad())"
      },
      {
       "t": "tab",
       "s": [
        [
         "Írásmód",
         "Használat"
        ],
        [
         "`import random`",
         "`random.randint(1, 6)`"
        ],
        [
         "`import random as r`",
         "`r.randint(1, 6)`"
        ],
        [
         "`from random import randint`",
         "`randint(1, 6)`"
        ]
       ]
      },
      {
       "t": "tipp",
       "s": "A saját fájlodat ne nevezd `random.py`-nak: a program azt importálná az igazi helyett."
      }
     ],
     "gy": [
      {
       "f": "Írj függvényt: hatvány(alap, kitevő=2)!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "def hatvány(alap, kitevő=2):\n    return alap ** kitevő\n\nprint(hatvány(5))\nprint(hatvány(2, 10))\nprint(hatvány(kitevő=3, alap=4))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "def hatvány(",
        "t": [
         {
          "ki": [
           25
          ],
          "hiv": "print(hatvány(5))"
         },
         {
          "ki": [
           1024
          ],
          "hiv": "print(hatvány(2, 10))"
         },
         {
          "ki": [
           64
          ],
          "hiv": "print(hatvány(kitevő=3, alap=4))"
         }
        ]
       }
      },
      {
       "f": "Hogyan készítesz saját gépen modult a kerületszámító függvényeidből?",
       "m": [
        {
         "t": "p",
         "s": "Mentsd `alakzat.py` néven a függvényeket. Ugyanabban a mappában a főprogram: `import alakzat`, majd `alakzat.kerület(3, 5)`."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mit ad hatvány(3), ha `def hatvány(a, k=2)`?",
       "v": [
        "9",
        "6",
        "hibát",
        "8"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik hibás?",
       "v": [
        "`f(b=2, 1)`",
        "`f(1, b=2)`",
        "`f(1, 2)`",
        "`f(b=2, a=1)`"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a modul?",
       "v": [
        "más programba importálható Python-fájl",
        "egy ciklus",
        "adattípus",
        "a gép alkatrésze"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "kulcsszavas paraméter",
       "m": "névvel megadott paraméter, amelynél a sorrend nem számít"
      },
      {
       "f": "modul",
       "m": "más programokban importálható Python-forrásfájl"
      }
     ]
    },
    {
     "id": "grafikusfellettkinter218-230",
     "cim": "Grafikus felület: tkinter",
     "o": "218–230",
     "cel": [
      "ablakot, gombot, beviteli mezőt készítesz",
      "megérted a főciklust és az eseménykezelést"
     ],
     "b": [
      {
       "t": "p",
       "s": "A **GUI** (grafikus felhasználói felület) ablakból, gombokból, menükből áll. A Python beépített eszköze a **tkinter**. Ez az oldal ablakot nem tud nyitni, ezért a kódot a saját gépeden, például Thonnyban futtasd!"
      },
      {
       "t": "kod",
       "ny": "python",
       "s": "import tkinter\n\nclass App:\n    def __init__(self, master):\n        self.db = 0\n        self.felirat = tkinter.Label(master, text='Még nem kattintottál.')\n        self.felirat.pack(padx=20, pady=10)\n        self.gomb = tkinter.Button(master, text='Kattints!', command=self.kattintás)\n        self.gomb.pack(pady=10)\n\n    def kattintás(self):\n        self.db += 1\n        self.felirat.config(text=f'{self.db} kattintás')\n\nfőablak = tkinter.Tk()\nfőablak.title('Számláló')\napp = App(főablak)\nfőablak.mainloop()"
      },
      {
       "t": "h",
       "s": "Hogyan működik?"
      },
      {
       "t": "ol",
       "s": [
        "`Tk()` létrehozza a főablakot.",
        "Elhelyezzük a **vezérlőelemeket** (widgeteket): Label, Button, Entry, Text, Menu, Radiobutton, Checkbutton.",
        "`pack()` vagy `grid(row=…, column=…)` teszi őket a helyükre.",
        "`mainloop()`: a **főciklus** vár az eseményekre, és meghívja a megfelelő függvényt."
       ]
      },
      {
       "t": "hiba",
       "s": "`command=self.kattintás` zárójel **nélkül**! Zárójellel azonnal lefutna, és a gomb nem csinálna semmit."
      },
      {
       "t": "h",
       "s": "Két nagyobb program"
      },
      {
       "t": "p",
       "s": "**Sajáttömb:** szövegszerkesztő Text elemmel, Fájl menüvel (Új, Megnyitás, Mentés), Névjeggyel és Beállításokkal. A színt rádiógomb (egy választható), a félkövért és a dőltet jelölőnégyzet (több is választható) állítja. **Pár szóban:** szótanuló kilenc gombbal."
      },
      {
       "t": "p",
       "s": "Ha több gomb különböző paraméterrel hívja ugyanazt: `command=lambda szó=angol: self.vizsgál(szó)`."
      },
      {
       "t": "p",
       "s": "A szótanuló logikája ablak nélkül itt is kipróbálható:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "import random\nszótár = {}\nwith open('szavak.txt') as f:\n    for sor in f:\n        magyar, angol = sor.strip().split()\n        szótár[magyar] = angol\npont = 0\nfor magyar in random.sample(list(szótár), 3):\n    if input(magyar + ' angolul: ') == szótár[magyar]:\n        print('Helyes!')\n        pont += 1\n    else:\n        print('A jó válasz:', szótár[magyar])\nprint(pont, '/ 3')"
      }
     ],
     "gy": [
      {
       "f": "Készíts euróátváltó ablakot! (Az árfolyam legyen beírható.)",
       "m": [
        {
         "t": "kod",
         "ny": "python",
         "s": "import tkinter\n\ndef átvált():\n    try:\n        ft = float(euró.get()) * float(árfolyam.get())\n        eredmény.config(text=f'{ft:.0f} Ft')\n    except ValueError:\n        eredmény.config(text='Számot írj be!')\n\nablak = tkinter.Tk()\nablak.title('Euróátváltó')\ntkinter.Label(ablak, text='Euró:').grid(row=0, column=0)\neuró = tkinter.Entry(ablak)\neuró.grid(row=0, column=1)\ntkinter.Label(ablak, text='Árfolyam:').grid(row=1, column=0)\nárfolyam = tkinter.Entry(ablak)\nárfolyam.grid(row=1, column=1)\ntkinter.Button(ablak, text='Átvált', command=átvált).grid(row=2, column=0)\neredmény = tkinter.Label(ablak, text='')\neredmény.grid(row=2, column=1)\nablak.mainloop()"
        }
       ]
      },
      {
       "f": "Rádiógomb vagy jelölőnégyzet? a) világos/sötét téma b) feltétek a pizzán",
       "m": [
        {
         "t": "p",
         "s": "a) rádiógomb: pontosan egy lehet. b) jelölőnégyzet: több is választható."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mit csinál a mainloop()?",
       "v": [
        "várja és kiszolgálja az eseményeket",
        "bezárja az ablakot",
        "kirajzol egy gombot",
        "beolvas egy fájlt"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik a helyes?",
       "v": [
        "`command=self.ment`",
        "`command=self.ment()`",
        "`command='ment'`",
        "`command=print` mindig"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik elem való egysoros szövegbevitelre?",
       "v": [
        "Entry",
        "Label",
        "Button",
        "Menu"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mire jó a grid?",
       "v": [
        "rácsba rendezi az elemeket",
        "rajzol",
        "menüt készít",
        "fájlt ment"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "GUI",
       "m": "grafikus felhasználói felület"
      },
      {
       "f": "widget (vezérlőelem)",
       "m": "az ablak eleme, például gomb vagy szövegmező"
      },
      {
       "f": "főciklus",
       "m": "az eseményekre váró és azokat kiszolgáló ciklus"
      }
     ]
    }
   ]
  }
 ]
};
window.FAJLOK = {
 "allatok.txt": "Totyak kacsa 1\nLakli kutya 12\nHektor kutya 4\nPuha birka 3\nNyeldekel kecske 5\nCsinibaba szarvasmarha 3\nNyakas liba 2\nDinka malac 1\nCoca malac 1\nSmafu malac 3\nTarajos kakas 1\nCsillag macska 2\nZokni macska 3\nPamacs birka 4\nLatyak kacsa 2",
 "tura.txt": "81, 95, 72, 71, 76, 81, 113, 111, 104, 97, 88, 103, 79, 109, 109, 60, 74, 116, 91, 95, 93, 68, 120, 106, 87, 65, 118, 119, 100, 89, 110, 77, 79, 67, 82, 106, 105, 117, 63, 64, 118, 103, 68, 95, 96, 94, 63, 119, 72, 105, 105, 104, 61, 66, 89, 61, 82, 115, 80, 66, 78, 90, 119, 107, 97, 115, 102, 73, 100, 102, 92, 120, 116, 95, 114, 107, 100, 105, 101, 89, 79, 115, 84, 68, 77, 63, 67, 119, 99, 96, 89, 77, 60, 79, 107, 102, 82, 72, 85, 119\n",
 "hajonaplo.txt": "107-12\n109-34\n210-87\n202-3\n349-198\n17-251\n197-37\n",
 "naplo.txt": "Nagy Cikornya, 11zs, 5 4 5 3 2 4t 5 4 3 3t 4 3\nKiss Hokedli, 11zs, 2 4 3 5 4 4 4t 4 2\nKlassz Piruett, 10zs, 5 5 5t 5 5 5t 5 5 5 5t 5 5 5 5\nPapp Pizsama, 11x, 2 5 2 3t 3 4 4 3t 4 4t 2\nFalus Bizsu, 11x, 5 5 5 5t 4 5 5 5t 4 4 5t 5 5\nErnyei Florida Paletta, 11x, 2 2 3 3t 2 2 4 4 4t 3 3t 4\nNagy Bukta, 11x, 1 1 1 2t 2t 2t\nMajdnem Jeles, 11zs, 4 4 4 4 4 4 4 5t 5t 5t\n",
 "szavak.txt": "alma apple\nfa tree\nasztal table\nkacsa duck\npapucs slippers\nhat six\nceruza pencil\nablak window\nkeret frame\ntabletta pill\nkulcs key\nelem battery\ndoboz box\nfej head\nbicikli bicycle"
};
window.MODULOK = {"beka.py": "#!/usr/bin/env python3\n\nbékák = ['vöröshasú unka', 'sárgahasú unka',\n         'barna ásóbéka', 'barna varangy',\n         'zöld varangy', 'zöld levelibéka',\n         'gyepi béka', 'mocsári béka',\n         'erdei béka', 'tavi béka',\n         'kis tavibéka', 'kecskebéka']\n\nimport random\ndef véletlen_béka():\n    return random.choice(békák)\n\nclass Béka():\n    def __init__(self):\n        self.faj = véletlen_béka()\n\n    def hangot_ad(self):\n        hang = random.choice(['Brekk!', 'Kurutty!'])\n        return hang\n"};
window.RACSOK = {
"taborok": {"cim":"Nyári táborok (taborok.txt)","adat":[["Felelős","Helyszín","Kezdete","Vége","Létszám","Napok","Vezetéknév","Utónév","Hónap","Tábornapok"],
["Szabó Ingeborg","Soroksár",44364,44366,24],
["Koczka Richárd","Fonyód",44365,44369,24],
["Csontos Csaba","Sülysáp",44368,44369,32],
["Farkas Fábián","Zamárdi",44370,44372,32],
["Fekete Lilla","Balaton",44370,44372,24],
["Katona Örs","Rezi",44372,44377,16],
["Boronkai László","Balaton",44375,44379,24],
["Füvesi Tamás","Cserhát",44380,44394,24],
["Zimonyi Gábor","Tisza-tó",44387,44394,16],
["Gyulai Máté","Szarvas",44388,44391,32],
["Horváth Ilona","Kemence",44389,44393,16],
["Mészáros Éva","Zebegény",44391,44395,48],
["Czóbert Hanna","Siófok",44396,44400,32],
["Buga Jakab","Sárvár",44410,44413,32],
["Mohos Melinda","Őrség",44419,44422,16],
["Komonyik Pál","Hortobágy",44420,44424,16],
["Hetes Máté","Komárom",44423,44427,12],
["Cserepes Ilona","Balatonfüred",44426,44430,24],
["Sámson Ivó","Talpasvölgy",44429,44433,18],
["István Etelka","Sopron",44431,44435,32]],"valt":"A2:E21","fm":{"C":"d","D":"d"},"f":[{"c":"F2","f":"Hány napos a tábor? Az első és az utolsó nap is számít.","m":"=D2-C2+1","s":"vége − kezdete + 1","le":"F21"},{"c":"G2","f":"Mi a felelős vezetékneve?","m":"=BAL(A2;SZÖVEG.KERES(\" \";A2)-1)","s":"A szóköz előtti rész: BAL és SZÖVEG.KERES.","le":"G21"},{"c":"H2","f":"Mi az utóneve?","m":"=KÖZÉP(A2;SZÖVEG.KERES(\" \";A2)+1;100)","s":"A szóköz utáni résztől a végéig.","le":"H21"},{"c":"I2","f":"Hányadik hónapban kezdődik?","m":"=HÓNAP(C2)","s":"HÓNAP függvény","le":"I21"},{"c":"J2","f":"Mennyi a tábornapok száma (létszám · napok)?","m":"=E2*F2","s":"szorzás","le":"J21"}]},
"lepcso": {"cim":"Lépcsőfutás (lepcsofutas.xlsx)","adat":[["Lépcsőfutás",null,"g =",9.81,"h =",14.82],
["név","nem","m","t","P (W)","P (LE)",null,"Kérdés","Válasz"],
["Adrián","F",72,56,null,null,null,"Fiúk száma"],
["Albert","F",72,43,null,null,null,"Fiúk átlagideje"],
["Alvin","F",76,44,null,null,null,"Lányok átlagideje"],
["Délia","L",52,48,null,null,null,"Legjobb teljesítmény"],
["Dominik","F",74,51,null,null,null,"Kié?"],
["Döme","F",72,53,null,null,null,"Legjobb lány (W)"],
["Emília","L",55,46],
["Gabriella","L",62,46],
["Gréti","L",64,58],
["Huba","F",77,47],
["Igor","F",74,48],
["Judit","L",60,82],
["Katalin","L",63,72],
["Klára","L",76,51],
["Lajos","F",79,50],
["László","F",69,56],
["Lénárd","F",73,54],
["Lia","L",66,42],
["Márk","F",76,67],
["Melitta","L",65,48],
["Menyhért","F",66,45],
["Miriam","L",70,47],
["Nárcisz","L",61,58],
["Rozália","L",54,72],
["Szabrina","L",63,50],
["Szilvia","L",68,64],
["Tibor","F",84,48],
["Vica","L",69,48],
["Zénó","F",73,63],
["Zorán","F",74,71]],"fej":2,"valt":"A3:D32","par":["D1","F1"],"f":[{"c":"E3","f":"Mennyi a teljesítmény wattban? P = m · g · h / t","m":"=C3*$D$1*$F$1/D3","s":"A g a D1, a h az F1 cellában van, mindkettőt rögzítsd!","le":"E32"},{"c":"F3","f":"Mennyi ez lóerőben? (1 LE = 746 W)","m":"=E3/746","s":"osztás 746-tal","le":"F32"},{"c":"I3","f":"Hány fiú (F) futott?","m":"=DARABTELI(B3:B32;\"F\")","s":"DARABTELI"},{"c":"I4","f":"Mennyi a fiúk átlagideje?","m":"=ÁTLAGHA(B3:B32;\"F\";D3:D32)","s":"ÁTLAGHA(hol;mit;mit átlagolok)"},{"c":"I5","f":"Mennyi a lányok átlagideje?","m":"=ÁTLAGHA(B3:B32;\"L\";D3:D32)","s":"ugyanaz \"L\"-lel"},{"c":"I6","f":"Mennyi a legnagyobb teljesítmény (W)?","m":"=MAX(E3:E32)","s":"MAX"},{"c":"I7","f":"Ki érte el?","m":"=INDEX(A3:A32;HOL.VAN(I6;E3:E32;0))","s":"INDEX és HOL.VAN"},{"c":"I8","f":"Mennyi a lányok legjobb teljesítménye?","m":"=MAXHA(E3:E32;B3:B32;\"L\")","s":"MAXHA(értékek;hol keresek;mit)"}]},
"haromszog": {"cim":"Derékszögű háromszögek","adat":[["a","b","Átfogó","α (fok)",null,"Átfogó","α (fok)","a"],
[5,12,null,null,null,3,30],
[3,4,null,null,null,6,45],
[8,15,null,null,null,10,60],
[7,24,null,null,null,13,22]],"valt":"A2:B5","f":[{"c":"C2","f":"Mennyi az átfogó?","m":"=GYÖK(A2^2+B2^2)","s":"Pitagorasz-tétel","le":"C5"},{"c":"D2","f":"Hány fokos az a-val szemközti szög?","m":"=FOK(ARCTAN(A2/B2))","s":"ARCTAN radiánt ad, a FOK váltja át.","le":"D5"},{"c":"H2","f":"Az F oszlopban az átfogó, a G-ben a szög van. Mennyi az a befogó?","m":"=F2*SIN(RADIÁN(G2))","s":"a = átfogó · sin α, a szög radiánban!","le":"H5"}]},
"penzugy": {"cim":"Betét, hitel, megtakarítás","adat":[["Év","Tőke","Kamatláb","Kamat","Év végén",null,"Hitel (Ft)",10000000],
[1,100000,0.04,null,null,null,"Éves kamat",0.04],
[2,null,0.045,null,null,null,"Futamidő (év)",20],
[3,null,0.05,null,null,null,"Éves részlet"],
[4,null,0.055,null,null,null,"Havi részlet"],
[5,null,0.06,null,null,null,"Összesen (évi részlettel)"],
[null,null,null,null,null,null,"Évi megtakarítás",120000],
[null,null,null,null,null,null,"Gyűlik (4%, 20 év)"]],"valt":null,"par":["B2","H1","H2","H7"],"fm":{"C":"%","H2":"%"},"f":[{"c":"E2","f":"Mennyi a tőke az 1. év végén? (tőke · (1 + kamatláb))","m":"=B2*(1+C2)","s":"B2 és C2 kell hozzá."},{"c":"B3","f":"Mennyi a tőke a 2. év elején?","m":"=E2","s":"Ugyanannyi, mint az előző év végén."},{"c":"H4","f":"Mennyi az éves törlesztőrészlet? (H1 hitel, H2 kamat, H3 év)","m":"=RÉSZLET(H2;H3;H1)","s":"RÉSZLET(kamat;időszakok;hitel), az eredmény negatív."},{"c":"H5","f":"Mennyi a havi részlet?","m":"=RÉSZLET(H2/12;H3*12;H1)","s":"A kamatot 12-vel osztod, az éveket 12-vel szorzod."},{"c":"H6","f":"Mennyit fizetsz összesen évi részletekkel? (negatív szám lesz)","m":"=H4*H3","s":"éves részlet · évek"},{"c":"H8","f":"Mennyi gyűlik össze, ha évente beteszed a H7-et, a kamat H2, az idő H3? (Pozitív szám legyen!)","m":"=JBÉ(H2;H3;-H7)","s":"JBÉ(kamat;időszakok;-befizetés)"}]},
"felveteli": {"cim":"Felvételi, 150 jelentkező (felveteli.xlsx)","adat":[["Név","Nem","Tagozat","Nyelv1","Nyelv2","Matematika","Magyar","Szóbeli","Összesen"],
["Ablonczi Zoltán","F","általános","olasz","francia",39,34,21,null,null,"Humánosok"],
["Aigner Győző","F","reál","kínai","német",44,34,23,null,null,"Humános lányok"],
["Almási Paulina","L","általános","német","koreai",46,37,17,null,null,"Reálosok matekátlaga"],
["Ambrózy Erika","L","általános","spanyol",null,42,46,23,null,null,"Reálos, matek ≥ 45"],
["Ambrus Gréti","L","humán","német","német",39,48,25,null,null,"Legjobb összpont"],
["Babarczy Jenő","F","reál","orosz","olasz",41,37,13,null,null,"Humános fiúk összpontja"],
["Balajthy Barnabás","F","általános","spanyol","latin",48,48,11,null,null,"A legjobb neve"],
["Bálinth Beáta","L","reál","spanyol","német",40,37,19],
["Ballogh Jadviga","L","reál","kínai","francia",45,44,24],
["Bársony Lenke","L","általános","spanyol","francia",49,43,21],
["Bartha Karolin","L","humán","spanyol","német",27,40,23],
["Bartók Manfréd","F","reál","francia","olasz",40,33,10],
["Baumgartner Tímea","L","általános","olasz","spanyol",32,34,14],
["Berczeli Jusztina","L","humán","olasz","kínai",28,49,23],
["Bernáth André","F","reál","spanyol","orosz",36,35,24],
["Bernáth Medárd","F","humán","francia","német",29,34,22],
["Beszterczei Erik","F","általános","német","olasz",48,42,10],
["Bocskai Dorián","F","általános","orosz","német",38,30,16],
["Bocskor Edna","L","humán","német","spanyol",37,42,20],
["Bolla Csilla","L","humán","német","latin",44,48,21],
["Bonyhádi Lukrécia","L","humán","francia","koreai",38,45,23],
["Bölcskey Alíz","L","általános","francia","német",27,35,14],
["Brájer Szabrina","L","reál","olasz",null,48,33,21],
["Bujdosó Alexander","F","reál","francia",null,36,36,12],
["Büki Andor","F","reál","olasz","kínai",49,32,20],
["Czakó Vendel","F","általános","spanyol","olasz",48,49,19],
["Dabasi Anikó","L","reál","spanyol","német",48,34,17],
["Dallos Eliza","L","reál","spanyol","német",47,29,13],
["Davidovics Katalin","L","általános","latin","német",33,39,20],
["Dibusz Ábel","F","reál","olasz","orosz",38,30,24],
["Dimitrijevics Ákos","F","általános","olasz","német",47,28,11],
["Dobrosi Lénárt","F","humán","német","orosz",39,49,12],
["Dohnányi Leila","L","reál","spanyol","német",28,40,21],
["Döme Dezső","F","reál","francia","orosz",38,36,22],
["Döme Dezső","L","humán","kínai","orosz",25,34,20],
["Ekhardt Károly","F","humán","spanyol","német",42,42,19],
["Emődi József","F","reál","spanyol","latin",50,26,25],
["Engelhardt Norbert","F","reál","kínai","olasz",40,27,15],
["Erdős Miklós","F","humán","francia","német",39,40,16],
["Estók Ákos","F","általános","francia","spanyol",40,28,14],
["Esztergomi Roland","F","reál","francia","spanyol",46,42,18],
["Faragó Aléna","L","általános","francia","olasz",40,40,10],
["Fedorcsak Jácint","F","általános","olasz","francia",46,47,21],
["Fejszés Oktávia","L","humán","francia","német",40,40,22],
["Filipovics Loránd","F","általános","kínai","francia",28,38,15],
["Fodor Jolán","L","humán","francia","német",41,46,14],
["Fonyódi Cecília","L","általános","francia","orosz",25,39,12],
["Fonyódi Rebeka","L","reál","német","kínai",39,41,22],
["Fórizs Leonárd","F","általános","francia","német",29,35,23],
["Fördős Verbéna","L","reál","spanyol","német",47,36,21],
["Fried Kármen","L","általános","spanyol","latin",31,35,15],
["Fromm Erna","L","humán","spanyol","francia",48,31,19],
["Fromm Zakariás","F","általános","spanyol","francia",45,49,15],
["Gálik Mária","L","reál","olasz","német",49,40,21],
["Gáspár Kinga","L","általános","spanyol","német",26,46,10],
["Gazda Korinna","L","humán","spanyol","német",39,39,18],
["Gergelyfy Ábel","F","humán","francia","olasz",41,43,12],
["Gersics Miksa","F","általános","olasz","német",31,45,13],
["Göde Apor","F","humán","orosz","kínai",38,36,18],
["Göde Szabolcs","F","általános","francia","német",43,31,14],
["Götz Lola","L","humán","német","koreai",27,31,24],
["Gulácsy Lujza","L","általános","német","francia",35,39,20],
["Gulácsy Melánia","L","reál","francia",null,39,46,20],
["Guttenberg Piroska","L","általános","olasz","francia",30,40,25],
["Gyetvai Márton","F","általános","francia","olasz",44,36,17],
["Győrffy Hélia","L","reál","német","orosz",34,36,11],
["Gyuricza Melánia","L","általános","olasz","német",46,48,15],
["Gyurovics Rezső","F","reál","orosz","francia",35,34,13],
["Hadas Elektra","L","humán","kínai","olasz",37,25,18],
["Hajdú Bence","F","humán","olasz","francia",31,37,25],
["Hajós Szonja","L","reál","német","olasz",35,32,19],
["Hamburger Lívia","L","általános","francia","spanyol",49,41,21],
["Hidvégi Alajos","F","általános","német","francia",36,48,23],
["Holics Ákos","F","általános","spanyol","francia",34,44,11],
["Holló Mirtill","L","általános","kínai","német",32,43,19],
["Hordós Emil","F","általános","olasz","német",42,39,14],
["Huszti Sámson","F","általános","német","német",26,34,16],
["Jakabfalvy Andrea","L","általános","spanyol","francia",45,49,24],
["Kádár Laura","L","általános","német","orosz",33,44,23],
["Kallus Bíborka","L","reál","kínai","spanyol",47,31,25],
["Kántor Axel","F","reál","spanyol","német",50,21,12],
["Kántor Lipót","F","reál","francia","kínai",39,43,11],
["Kasparek Endre","F","reál","spanyol","latin",27,35,20],
["Kassai André","F","általános","német","olasz",34,48,23],
["Kiss Leopold","F","reál","francia","német",42,37,15],
["Kiss Leopold","L","általános","olasz","német",25,29,15],
["Kőhegyi Döme","F","általános","orosz","német",35,50,22],
["Körmendi Jakab","F","általános","francia","spanyol",39,44,10],
["Környei Domonkos","F","általános","spanyol","kínai",29,43,23],
["Kőszegi Anikó","L","általános","spanyol","német",41,37,18],
["Kubovics Gyula","F","humán","német","latin",46,46,20],
["Madocsai Klarissza","L","humán","kínai","latin",28,39,19],
["Mahrer Izolda","L","humán","francia",null,29,33,18],
["Mahrer Zsombor","F","humán","olasz","latin",31,49,15],
["Majoros Alexander","F","általános","kínai","német",26,47,11],
["Maksay Anna","L","humán","olasz","francia",27,46,12],
["Mándy Oszkár","F","reál","kínai","német",38,23,23],
["Márki Ildikó","L","humán","német","német",27,45,15],
["Matuska Eszter","L","általános","spanyol","orosz",35,50,22],
["Matuska Gergely","F","általános","spanyol","francia",29,34,19],
["Medve Diána","L","reál","spanyol","francia",36,39,19],
["Milenkovics Izabella","L","humán","német",null,28,45,23],
["Monori Lea","L","humán","olasz","koreai",43,38,22],
["Monori Lea","L","általános","spanyol","olasz",25,40,21],
["Nógrádi Roland","F","általános","spanyol",null,48,50,19],
["Nyerges Gina","L","általános","francia","német",49,49,19],
["Nyerges Kálmán","F","reál","német","francia",46,27,21],
["Nyitrai Róza","L","általános","orosz","olasz",39,43,11],
["Ónodi Linett","L","általános","kínai","francia",44,26,12],
["Ónodi Titusz","F","általános","olasz","német",38,37,18],
["Pákai Belinda","L","általános","olasz","orosz",30,36,22],
["Pákai Dorotea","L","humán","német","francia",28,42,20],
["Papszt Ince","F","reál","német","kínai",29,29,25],
["Puhala Hugó","F","reál","orosz","német",41,47,19],
["Püspök Gusztáv","F","általános","német","német",42,44,16],
["Rácz Salamon","F","humán","francia","német",44,35,13],
["Radó Gerzson","F","általános","olasz","kínai",37,41,17],
["Rapcsányi Sámson","F","reál","kínai","német",39,35,11],
["Rátgéber Áron","F","humán","német","német",49,32,20],
["Rudolf Donatella","L","humán","latin","kínai",29,49,17],
["Simonovics Arianna","L","humán","kínai","francia",36,43,25],
["Simonovics Edna","L","reál","olasz","spanyol",37,36,16],
["Skrapits Teodor","F","humán","spanyol","kínai",37,35,24],
["Szemán Zorka","L","általános","olasz","spanyol",44,46,15],
["Szilassy Kelemen","F","általános","német","olasz",25,41,17],
["Szilassy Kelemen","F","reál","olasz","francia",38,37,13],
["Szilvási Samu","F","általános","spanyol","francia",34,42,18],
["Szitás Csaba","F","reál","kínai","olasz",38,26,17],
["Szlovák Ernesztina","L","reál","német","német",39,29,21],
["Szobi Rita","L","általános","német","olasz",42,36,11],
["Szokolovics Pál","F","humán","német","koreai",49,32,19],
["Szolomájen Klaudia","L","reál","francia","koreai",48,19,23],
["Szőnyi Kolos","F","általános","francia","spanyol",46,47,20],
["Sztojcsev Fruzsina","L","reál","francia","német",50,31,16],
["Taglieber Stella","L","általános","latin","kínai",42,31,17],
["Tauschler Brúnó","F","reál","spanyol","német",46,26,23],
["Tauschler Hedvig","L","általános","német","orosz",44,36,12],
["Tauschler Móric","F","általános","francia","spanyol",28,38,14],
["Töröcsik Tivadar","F","humán","német",null,43,49,11],
["Trombitás Izolda","L","humán","kínai","olasz",36,43,20],
["Tüzkő Valér","F","általános","francia","orosz",45,49,14],
["Vecsei Csaba","F","általános","német","kínai",47,45,18],
["Vékony Barna","F","reál","francia",null,43,37,12],
["Virosztek Bella","L","reál","francia","olasz",41,45,10],
["Wild Róza","L","reál","francia","latin",44,36,11],
["Wotticzky Natália","L","általános","francia","latin",45,50,25],
["Zágoni Otília","L","általános","spanyol","német",45,27,11],
["Zucker Aurélia","L","általános","német","francia",33,28,24],
["Zsupunszki Fedor","F","általános","kínai","spanyol",42,33,10],
["Zsurkán Emánuel","F","humán","orosz","német",32,34,15]],"valt":"A2:H151","f":[{"c":"I2","f":"Mennyi az összpontszám (matematika, magyar, szóbeli)?","m":"=SZUM(F2:H2)","s":"SZUM soronként","le":"I151"},{"c":"L2","f":"Hány humán tagozatos jelentkező van?","m":"=DARABTELI(C2:C151;\"humán\")","s":"DARABTELI a C oszlopon"},{"c":"L3","f":"Hány humán tagozatos lány (L) van?","m":"=DARABHATÖBB(C2:C151;\"humán\";B2:B151;\"L\")","s":"DARABHATÖBB(tart1;felt1;tart2;felt2)"},{"c":"L4","f":"Mennyi a reál tagozatosok matematikaátlaga?","m":"=ÁTLAGHA(C2:C151;\"reál\";F2:F151)","s":"ÁTLAGHA(hol;mit;mit átlagolok)"},{"c":"L5","f":"Hány reálos ért el legalább 45 pontot matematikából?","m":"=DARABHATÖBB(C2:C151;\"reál\";F2:F151;\">=45\")","s":"A feltétel: \">=45\""},{"c":"L6","f":"Mennyi a legjobb összpontszám?","m":"=MAX(I2:I151)","s":"MAX"},{"c":"L7","f":"Mennyi a humán tagozatos fiúk (F) összpontszáma együtt?","m":"=SZUMHATÖBB(I2:I151;C2:C151;\"humán\";B2:B151;\"F\")","s":"A SZUMHATÖBB-nél az összegzendő tartomány az első."},{"c":"L8","f":"Mi a legjobb összpontszámú jelentkező neve? (Holtversenynél az első.)","m":"=INDEX(A2:A151;HOL.VAN(L6;I2:I151;0))","s":"INDEX és HOL.VAN"}]}
};
