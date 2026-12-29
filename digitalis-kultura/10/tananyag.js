window.TANANYAG = {
 "ev": 10,
 "cim": "Digitális kultúra 10. évfolyam",
 "leiras": "Függvények, típusalgoritmusok, saját honlap és az adatbázisok alapjai. Olvasd el, próbáld ki, oldd meg!",
 "fejezetek": [
  {
   "cim": "Táblázatkezelés más tantárgyakban",
   "leckek": [
    {
     "id": "azeurpaiuniadatai7-8",
     "cim": "Az Európai Unió adatai",
     "o": "7–8",
     "cel": [
      "valódi statisztikát elemzel képletekkel",
      "megkeresed, melyik országhoz tartozik a legnagyobb érték"
     ],
     "b": [
      {
       "t": "p",
       "s": "Az eu.xlsx fájl 27 tagállam adatait tartalmazza: belépés éve, terület (ezer km²), népesség (millió fő), GDP (milliárd €), várható élettartam, főváros. A nyers számok még nem válaszok: **arányokat** kell képezni."
      },
      {
       "t": "h",
       "s": "Mértékegységek"
      },
      {
       "t": "p",
       "s": "Népsűrűség = népesség / terület. Csakhogy a népesség **millióban**, a terület **ezerben** van. Millió / ezer = ezer, ezért szorozni kell 1000-rel:"
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "=D2/C2*1000"
      },
      {
       "t": "p",
       "s": "Az egy főre jutó GDP: milliárd / millió = ezer, tehát `=F2/D2*1000`."
      },
      {
       "t": "h",
       "s": "Melyik országé a legnagyobb?"
      },
      {
       "t": "p",
       "s": "A `=MAX(F2:F28)` csak a számot adja. Az országhoz visszafelé kell keresni:"
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "=INDEX(A2:A28;HOL.VAN(MAX(F2:F28);F2:F28;0))"
      },
      {
       "t": "p",
       "s": "Belülről kifelé olvasd: legnagyobb GDP → hányadik sorban van → az a sor melyik ország."
      },
      {
       "t": "hiba",
       "s": "Az uniós népsűrűség **nem** a népsűrűségek átlaga! Az összes népességet kell osztani az összes területtel, különben az apró Málta ugyanannyit számít, mint Németország."
      },
      {
       "t": "h",
       "s": "Gyakorlótáblázat"
      },
      {
       "t": "racs",
       "s": "eu"
      }
     ],
     "gy": [
      {
       "f": "Nyisd meg az eu.xlsx fájlt! Mennyi az EU területe, népessége és népsűrűsége?",
       "m": [
        {
         "t": "p",
         "s": "`=SZUM(C2:C28)` → kb. **4132 ezer km²**; `=SZUM(D2:D28)` → kb. **446,5 millió fő**; a hányados · 1000 → kb. **108 fő/km²**."
        }
       ]
      },
      {
       "f": "Melyik a legsűrűbben lakott ország, és mennyi az értéke?",
       "m": [
        {
         "t": "p",
         "s": "`=INDEX(A2:A28;HOL.VAN(MAX(E2:E28);E2:E28;0))` → **Málta**, kb. 1538 fő/km²."
        }
       ]
      },
      {
       "f": "Hány ország lépett be 2004-ben? Milyen függvény kell?",
       "m": [
        {
         "t": "p",
         "s": "`=DARABTELI(B2:B28;2004)`. Az alapítóknál szöveg áll („alapító”), őket ez helyesen kihagyja."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "be",
       "k": "Írj képletet az F2:F28 tartomány legnagyobb értékére!",
       "v": [
        "=MAX(F2:F28)"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért szorzunk 1000-rel a népsűrűségnél?",
       "v": [
        "mert millió/ezer = ezer",
        "mert km²-ből m² lesz",
        "hogy szebb szám legyen",
        "mert ezrelék kell"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad a HOL.VAN(...;0) utolsó paramétere?",
       "v": [
        "pontos egyezést ír elő",
        "az első oszlopot jelenti",
        "nullát ír ki",
        "kerekít"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik ország GDP-je a legnagyobb a táblázatban?",
       "v": [
        "Németország",
        "Málta",
        "Franciaország",
        "Ausztria"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "GDP",
       "m": "bruttó hazai termék: egy ország egy év alatt előállított javainak értéke"
      },
      {
       "f": "népsűrűség",
       "m": "egy négyzetkilométerre jutó lakosok száma"
      }
     ]
    },
    {
     "id": "egyenleteksferdehajts9-12",
     "cim": "Egyenletek és ferde hajítás",
     "o": "9–12",
     "cel": [
      "megoldasz másodfokú egyenletet képletekkel",
      "értéktáblából és grafikonból közelítő gyököt olvasol le",
      "mozgást modellezel kis időlépésekkel"
     ],
     "b": [
      {
       "t": "h",
       "s": "Másodfokú egyenlet"
      },
      {
       "t": "p",
       "s": "Az ax² + bx + c = 0 megoldásainak számát a **diszkrimináns** dönti el: D = b² − 4ac."
      },
      {
       "t": "abra",
       "s": "masodfok"
      },
      {
       "t": "p",
       "s": "Ha A2, B2, C2 az együtthatók, akkor D2: `=B2*B2-4*A2*C2`, és az első gyök:"
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "=HA(D2<0;\"nincs megoldás\";(-B2-GYÖK(D2))/(2*A2))"
      },
      {
       "t": "hiba",
       "s": "A `/2*A2` hibás: a gép előbb oszt, aztán szoroz. A nevezőt tedd zárójelbe!"
      },
      {
       "t": "h",
       "s": "Amire nincs képleted: közelítés"
      },
      {
       "t": "p",
       "s": "Harmadfokú egyenletnél készíts értéktáblát, és figyeld, hol **vált előjelet** az eredmény. A −0,5x³ + 0,8x² − 0,6x + 1 = 0 esetén x = 1,6-nál 0,04 (pozitív), 1,8-nál −0,40 (negatív): a gyök a kettő között van. Ott finomabb lépésközzel folytatod."
      },
      {
       "t": "h",
       "s": "Ferde hajítás"
      },
      {
       "t": "p",
       "s": "A labda egyszerre két mozgást végez. Vízszintesen állandó a sebessége, függőlegesen a gravitáció másodpercenként 9,81 m/s-mal csökkenti."
      },
      {
       "t": "abra",
       "s": "hajitas"
      },
      {
       "t": "p",
       "s": "Táblázatban kis Δt lépésekkel számolunk: új sebesség = régi − g·Δt, új hely = régi + átlagsebesség·Δt. A Δt egy cellában van, `$B$2` hivatkozással, így egy helyen állítható."
      },
      {
       "t": "h",
       "s": "Gyakorlótáblázat"
      },
      {
       "t": "racs",
       "s": "masodfok"
      }
     ],
     "gy": [
      {
       "f": "Oldd meg: x² − 5x + 6 = 0!",
       "m": [
        {
         "t": "p",
         "s": "D = 25 − 24 = 1. x₁ = (5 − 1)/2 = **2**, x₂ = (5 + 1)/2 = **3**."
        }
       ]
      },
      {
       "f": "Melyik szögnél repül legmesszebb a labda azonos sebességgel? Próbáld ki az ábrán!",
       "m": [
        {
         "t": "p",
         "s": "**45°**-nál. A 30° és a 60° ugyanolyan messze visz, csak 60°-nál magasabbra száll."
        }
       ]
      },
      {
       "f": "Számítsd ki Pythonnal is, közelítő lépésekkel!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "import math\nv, szög, dt = 20, 45, 0.001\nvx = v * math.cos(math.radians(szög))\nvy = v * math.sin(math.radians(szög))\nx = y = 0\nwhile y >= 0:\n    x += vx * dt\n    új_vy = vy - 9.81 * dt\n    y += (vy + új_vy) / 2 * dt\n    vy = új_vy\nprint(round(x, 1), 'm')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "import math\n",
        "t": [
         {
          "ki": [
           40.8
          ]
         }
        ],
        "n": "20 m/s, 45 fok. Írd ki a távolságot egy tizedesre kerekítve!"
       }
      }
     ],
     "k": [
      {
       "t": "be",
       "k": "Mennyi a diszkrimináns, ha a = 1, b = 4, c = 4?",
       "v": [
        "0"
       ],
       "m": "16 − 16 = 0, ezért egy megoldás van."
      },
      {
       "t": "v",
       "k": "D < 0. Hány valós megoldás van?",
       "v": [
        "nincs",
        "egy",
        "kettő",
        "végtelen sok"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miről látszik, hogy két x érték között gyök van?",
       "v": [
        "előjelet vált a függvényérték",
        "mindkettő pozitív",
        "egyenlők",
        "nagyon nagyok"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Milyen irányú sebesség állandó a hajításnál?",
       "v": [
        "a vízszintes",
        "a függőleges",
        "mindkettő",
        "egyik sem"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "diszkrimináns",
       "m": "b² − 4ac, a megoldások számát mutatja meg"
      },
      {
       "f": "közelítő megoldás",
       "m": "a pontos érték tetszőlegesen kis hibával megadott becslése"
      }
     ]
    },
    {
     "id": "betgyakorisgskdtrs13-14",
     "cim": "Betűgyakoriság és kódtörés",
     "o": "13–14",
     "cel": [
      "megszámolod a betűket egy hosszú szövegben",
      "megérted, miért törhető fel az egyszerű betűcsere"
     ],
     "b": [
      {
       "t": "p",
       "s": "Ha minden betűt mindig ugyanarra cserélsz, az üzenet olvashatatlannak tűnik. A 26 betűs ábécé 26! ≈ 4 · 10²⁶ kulcsot ad, ezt végigpróbálni reménytelen. Mégis feltörhető, mert **a betűk gyakorisága megmarad**."
      },
      {
       "t": "abra",
       "s": "betuk"
      },
      {
       "t": "p",
       "s": "A legyjo.txt (Móricz: Légy jó mindhalálig, ékezet nélkül) kb. 405 ezer betűjéből ezek a leggyakoribbak:"
      },
      {
       "t": "tab",
       "s": [
        [
         "Betű",
         "e",
         "a",
         "t",
         "o",
         "n",
         "s",
         "l"
        ],
        [
         "arány",
         "12,5%",
         "12,3%",
         "8,9%",
         "7,2%",
         "6,4%",
         "5,9%",
         "5,6%"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Hogyan törjük fel?"
      },
      {
       "t": "ol",
       "s": [
        "Megszámoljuk a titkos szöveg betűit: `=DARABTELI(A:A;\"e\")`.",
        "Csökkenő sorrendbe rendezzük a gyakoriságot.",
        "A leggyakoribb jel valószínűleg e vagy a.",
        "Próbálkozunk, rövid szavakat és ismétlődő mintákat keresünk, javítunk."
       ]
      },
      {
       "t": "p",
       "s": "Ugyanez Pythonnal:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "szöveg = 'ide masolj be barmilyen hosszabb szoveget es nezd meg a gyakorisagot'\nfor betű in 'abcdefghijklmnopqrstuvwxyz':\n    db = szöveg.count(betű)\n    if db > 0:\n        print(betű, db, '#' * db)"
      },
      {
       "t": "tipp",
       "s": "Rövid üzenetnél a statisztika becsap. Minél hosszabb a titkos szöveg, annál könnyebb feltörni."
      }
     ],
     "gy": [
      {
       "f": "Törd fel: „d nxwbd xjdw”! (Eltolás 3-mal.)",
       "m": [
        {
         "t": "p",
         "s": "Minden betűt 3-mal visszalépünk: d→a, n→k, x→u, w→t, b→y; x→u, j→g, w→t. Eredmény: **„a kutya ugat”**."
        }
       ]
      },
      {
       "f": "Írj Python-programot, amely tetszőleges eltolással kódol!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "def kódol(szöveg, k):\n    eredmény = ''\n    for b in szöveg:\n        if 'a' <= b <= 'z':\n            b = chr((ord(b) - ord('a') + k) % 26 + ord('a'))\n        eredmény += b\n    return eredmény\n\ntitok = kódol('a kutya ugat', 3)\nprint(titok)\nprint(kódol(titok, -3))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "def kódol(szöveg, k):\n    ",
        "t": [
         {
          "ki": [
           "d nxwbd xjdw"
          ],
          "hiv": "print(kódol('a kutya ugat', 3))"
         },
         {
          "ki": [
           "abc"
          ],
          "hiv": "print(kódol('xyz', 3))"
         },
         {
          "ki": [
           "a kutya"
          ],
          "hiv": "print(kódol('d nxwbd', -3))"
         }
        ],
        "n": "A függvény neve: kódol(szöveg, k). A nem betű karakterek maradjanak változatlanok!"
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Miért törhető fel a betűcsere?",
       "v": [
        "a betűk gyakorisága megmarad",
        "mert kevés kulcsa van",
        "mert rövid a kulcs neve",
        "mert nem használ számokat"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Milyen szöveget könnyebb így feltörni?",
       "v": [
        "hosszút",
        "rövidet",
        "egy szót",
        "mindegy"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad a `% 26` a programban?",
       "v": [
        "a z után visszaugrik az a-ra",
        "26 betűt töröl",
        "százalékot számol",
        "nagybetűt csinál"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "betűgyakoriság",
       "m": "egy betű előfordulásának aránya a szövegben"
      },
      {
       "f": "helyettesítéses titkosítás",
       "m": "minden betűt egy másik, rögzített betűre cserélő eljárás"
      }
     ]
    }
   ]
  },
  {
   "cim": "Online kommunikáció",
   "leckek": [
    {
     "id": "digitlislbnyomsviselkeds15-18",
     "cim": "Digitális lábnyom és viselkedés",
     "o": "15–18",
     "cel": [
      "tudod, milyen nyomot hagysz a neten, és csökkented",
      "felismered az online bántalmazást, és tudod, mit tegyél"
     ],
     "b": [
      {
       "t": "p",
       "s": "Minden, amit közzéteszel, és minden, amit rólad rögzítenek, a **digitális lábnyomod**."
      },
      {
       "t": "ul",
       "s": [
        "**Aktív:** amit te teszel közzé: poszt, komment, kép.",
        "**Passzív:** ami magától keletkezik: keresések, helyadat, meglátogatott oldalak."
       ]
      },
      {
       "t": "p",
       "s": "A **süti** (cookie) kis adatfájl, amelyet a webhely a böngésződben tárol. Megjegyzi például a kosaradat, de követhet is több oldalon át."
      },
      {
       "t": "h",
       "s": "Csökkentsd a lábnyomod"
      },
      {
       "t": "ul",
       "s": [
        "Nézz utána magadnak a keresőben!",
        "Állítsd a profilod zártra, a régi fiókokat töröld.",
        "Csak a szükséges sütiket fogadd el.",
        "Közzététel előtt kérdezd meg: kiraknám ezt az iskola faliújságjára?"
       ]
      },
      {
       "t": "h",
       "s": "Online bántalmazás"
      },
      {
       "t": "tab",
       "s": [
        [
         "Forma",
         "Mit jelent?"
        ],
        [
         "flaming",
         "sértő, indulatos üzenetváltás"
        ],
        [
         "kirekesztés",
         "valakit szándékosan kihagynak a csoportból"
        ],
        [
         "kibeszélés, titok kiteregetése",
         "magánüzenet, kép továbbadása"
        ],
        [
         "megszemélyesítés",
         "a nevében írnak"
        ],
        [
         "cyberstalking",
         "kitartó online zaklatás, követés"
        ]
       ]
      },
      {
       "t": "p",
       "s": "**Ha téged bántanak:** ne válaszolj, mentsd el képernyőképen, tiltsd le, jelentsd, és szólj felnőttnek. Magyarországon a Kék Vonal gyermekeknek szóló száma: 116-111. **Ha látod:** ne lájkold, ne oszd tovább, állj mellé."
      },
      {
       "t": "tipp",
       "s": "Az online eszközök a fogyatékkal élőknek óriási segítséget adnak: felolvasás, feliratozás, hangvezérlés."
      }
     ],
     "gy": [
      {
       "f": "Egy osztálytársad kínos képe terjed a csoportban. Mit teszel, lépésenként?",
       "m": [
        {
         "t": "p",
         "s": "Nem továbbítom, és kérem a többiektől is a törlést. Írok neki privátban, hogy mellette állok. Képernyőképet mentek a feltöltőről, jelentem a bejegyzést, és szólunk egy tanárnak vagy szülőnek."
        }
       ]
      },
      {
       "f": "Sorolj fel két-két aktív és passzív nyomot a mai napodból!",
       "m": [
        {
         "t": "p",
         "s": "Például aktív: üzenet a csoportban, kedvelés. Passzív: a térkép rögzítette az útvonalam, a videóoldal megjegyezte, mit néztem."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Melyik passzív lábnyom?",
       "v": [
        "a keresési előzmény",
        "egy komment",
        "egy feltöltött kép",
        "egy blogbejegyzés"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a süti?",
       "v": [
        "a böngészőben tárolt kis adatfájl",
        "vírus",
        "tömörített kép",
        "reklám hangja"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi az első jó lépés bántó üzenet után?",
       "v": [
        "elmentem bizonyítékként",
        "visszaírok valami rosszabbat",
        "törlök mindent szó nélkül",
        "továbbküldöm másoknak"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "digitális lábnyom",
       "m": "az online tevékenységünk után maradó adatok összessége"
      },
      {
       "f": "süti (cookie)",
       "m": "a webhely által a böngészőben tárolt kis adatfájl"
      },
      {
       "f": "cyberbullying",
       "m": "online térben végzett, ismétlődő bántalmazás"
      }
     ]
    }
   ]
  },
  {
   "cim": "Publikálás tartalomkezelővel",
   "leckek": [
    {
     "id": "honlapcmsseltervezsskszt19-34",
     "cim": "Honlap CMS-sel: tervezés és készítés",
     "o": "19–34",
     "cel": [
      "tudod, mi a statikus és a dinamikus honlap, és mi a CMS",
      "megtervezed és elkészíted a saját honlapodat"
     ],
     "b": [
      {
       "t": "p",
       "s": "**Statikus** oldal: kész HTML-fájl, mindenkinek ugyanaz. **Dinamikus:** a szerver a kéréskor állítja össze adatbázisból, például hírek, hozzászólások."
      },
      {
       "t": "p",
       "s": "A **CMS** (Content Management System, tartalomkezelő rendszer) programozás nélkül enged honlapot szerkeszteni. Két út van: saját szerverre telepíted (WordPress, Drupal, Joomla), vagy kész online szolgáltatást használsz (Google Sites, Webnode)."
      },
      {
       "t": "tab",
       "s": [
        [
         "Funkció",
         "Mit jelent?"
        ],
        [
         "sablon (téma)",
         "kész kinézet, a tartalomtól függetlenül cserélhető"
        ],
        [
         "bővítmény",
         "új képesség, például galéria"
        ],
        [
         "jogosultság",
         "szerző ír, szerkesztő jóváhagy, adminisztrátor mindent tehet"
        ],
        [
         "munkafolyamat",
         "vázlat → ellenőrzés → közzététel"
        ],
        [
         "verziókezelés",
         "korábbi változat visszaállítható"
        ],
        [
         "többnyelvűség",
         "ugyanaz az oldal több nyelven"
        ]
       ]
      },
      {
       "t": "h",
       "s": "A nyolc lépés"
      },
      {
       "t": "ol",
       "s": [
        "**Tartalom és szerkezet:** gyűjtsd össze a szöveget, képet, és rajzold le a menüt.",
        "**Regisztráció** (iskolai fiókkal, ha lehet).",
        "**Új webhely**, név megadása.",
        "**Téma** kiválasztása.",
        "**Oldalak** létrehozása, legfeljebb két menüszint.",
        "**Feltöltés**, elrendezés, előnézet.",
        "**Közzététel.**",
        "**Tesztelés** telefonon és másik böngészőben, majd javítás."
       ]
      },
      {
       "t": "h",
       "s": "Webre másképp írunk"
      },
      {
       "t": "p",
       "s": "Az olvasó pásztáz. Rövid bekezdés, beszédes alcím, felsorolás, és a lényeg az elején."
      },
      {
       "t": "h",
       "s": "Beágyazás"
      },
      {
       "t": "p",
       "s": "Térképet, videót, bemutatót az `<iframe>` címkével tehetsz az oldalba; a kódot a szolgáltató „Megosztás > Beágyazás” menüje adja. Kis HTML-részlet is beilleszthető:"
      },
      {
       "t": "kod",
       "ny": "html",
       "s": "<h2 style=\"color: darkblue; background-color: lightyellow; padding: 8px\">Fontos információk!</h2>\n<p>A Hold <strong>27,3 nap</strong> alatt kerüli meg a Földet.</p>"
      },
      {
       "t": "hiba",
       "s": "A képet, szöveget nem elég „megtalálni”. Tüntesd fel: szerző (dátum): cím, webcím, letöltés dátuma – és csak szabadon felhasználhatót tölts fel."
      }
     ],
     "gy": [
      {
       "f": "A hold_honlap.zip anyagából készíts honlapot! Milyen menüt tervezel?",
       "m": [
        {
         "t": "p",
         "s": "Kezdőlap (rövid bemutatás, telihold.png) · A Hold alakja és felszíne (holdfelszin.jpg) · Holdfázisok (dagadohold, telihold, fogyohold képek galériában) · Holdfogyatkozás · Források. A fejléc képe: holdfazisok_fejlec.jpg."
        }
       ]
      },
      {
       "f": "Az iskolaújság CMS-ben készül. Ki milyen jogot kap: diákújságíró, magyartanár, informatikatanár?",
       "m": [
        {
         "t": "p",
         "s": "Diák: szerző (csak a saját cikkét írja). Magyartanár: szerkesztő (javít, közzétesz). Informatikatanár: adminisztrátor (bővítmények, jogosultságok)."
        }
       ]
      },
      {
       "f": "Írj 5 tesztszempontot a kész oldalhoz!",
       "m": [
        {
         "t": "p",
         "s": "Minden link működik; telefonon is olvasható; a képeknek van alt szövege; nincs helyesírási hiba; a források fel vannak tüntetve."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi a CMS?",
       "v": [
        "tartalomkezelő rendszer",
        "képszerkesztő",
        "keresőmotor",
        "titkosítási eljárás"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mitől dinamikus egy oldal?",
       "v": [
        "a szerver kéréskor állítja össze",
        "mozognak rajta a képek",
        "sok színe van",
        "gyorsan töltődik"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi történik témaváltáskor?",
       "v": [
        "a kinézet változik, a tartalom marad",
        "törlődik a szöveg",
        "új domain kell",
        "eltűnnek a jogosultságok"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit csinál az iframe?",
       "v": [
        "más oldalt ágyaz be",
        "keretet rajzol a képre",
        "táblázatot készít",
        "betűtípust vált"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "CMS",
       "m": "tartalomkezelő rendszer: honlap szerkesztése programozás nélkül"
      },
      {
       "f": "dinamikus honlap",
       "m": "kéréskor, adatokból összeállított weboldal"
      },
      {
       "f": "bővítmény (plugin)",
       "m": "a rendszer tudását növelő, telepíthető modul"
      }
     ]
    }
   ]
  },
  {
   "cim": "Információs társadalom",
   "leckek": [
    {
     "id": "eszolgltatsok35-37",
     "cim": "E-szolgáltatások",
     "o": "35–37",
     "cel": [
      "ismered az elektronikus ügyintézést és azonosítást",
      "biztonságosan vásárolsz és fizetsz online"
     ],
     "b": [
      {
       "t": "p",
       "s": "**Információs társadalomban** élünk: az információ előállítása, tárolása és továbbítása a gazdaság és a mindennapok alapja lett."
      },
      {
       "t": "tab",
       "s": [
        [
         "Terület",
         "Példa"
        ],
        [
         "e-közigazgatás",
         "magyarorszag.hu, okmányügyek, adóbevallás"
        ],
        [
         "e-egészségügy",
         "EESZT: e-recept, leletek"
        ],
        [
         "e-oktatás",
         "KRÉTA, okostankönyv"
        ],
        [
         "e-kereskedelem",
         "webáruház"
        ],
        [
         "e-bank",
         "átutalás telefonon"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Az állami ügyintézéshez hitelesen kell igazolnod, ki vagy. Erre szolgál az állami azonosítás, például a **Digitális Állampolgárság** alkalmazás vagy az e-személyi igazolvány."
      },
      {
       "t": "h",
       "s": "Mivel azonosíthatod magad?"
      },
      {
       "t": "ul",
       "s": [
        "**Amit tudsz:** jelszó, PIN.",
        "**Amid van:** telefon, kártya.",
        "**Ami vagy:** ujjlenyomat, arc."
       ]
      },
      {
       "t": "p",
       "s": "Erős azonosításhoz legalább két **különböző** csoportból kell elem."
      },
      {
       "t": "h",
       "s": "Webáruház ellenőrzőlista"
      },
      {
       "t": "ul",
       "s": [
        "Van cégnév, cím, telefonszám, adószám?",
        "https van, és pontos a domain?",
        "Nem gyanúsan olcsó?",
        "Fizetéskor a bank saját oldalára kerülsz?"
       ]
      },
      {
       "t": "p",
       "s": "Az Európai Unióban a legtöbb online vásárlástól **14 napon belül** indoklás nélkül elállhatsz."
      },
      {
       "t": "hiba",
       "s": "A https csak azt jelenti, hogy a kapcsolat titkosított. Csaló oldalnak is lehet lakatja!"
      }
     ],
     "gy": [
      {
       "f": "Sorold fel az online ügyintézés két előnyét és két hátrányát!",
       "m": [
        {
         "t": "p",
         "s": "Előny: éjjel-nappal elérhető, nincs sorban állás. Hátrány: eszköz és tudás kell hozzá, valamint adathalászok utánozhatják."
        }
       ]
      },
      {
       "f": "Jelszó és biztonsági kérdés: kétféle tényező?",
       "m": [
        {
         "t": "p",
         "s": "Nem, mindkettő „amit tudsz”. Jelszó + telefonos jóváhagyás viszont kettő."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Melyik valódi kéttényezős azonosítás?",
       "v": [
        "jelszó + telefonra küldött kód",
        "jelszó + PIN",
        "két jelszó",
        "ujjlenyomat + arc"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent a lakat a böngészőben?",
       "v": [
        "titkosított a kapcsolat",
        "biztosan becsületes a cég",
        "nincs vírus",
        "állami oldal"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hány napon belül léphetsz vissza általában egy online vásárlástól az EU-ban?",
       "v": [
        "14",
        "3",
        "30",
        "365"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "információs társadalom",
       "m": "olyan társadalom, amelyben az információ kezelése meghatározó"
      },
      {
       "f": "elállási jog",
       "m": "az online vásárló joga, hogy indoklás nélkül visszalépjen"
      }
     ]
    },
    {
     "id": "lhrekadathalszatgdpr38-40",
     "cim": "Álhírek, adathalászat, GDPR",
     "o": "38–40",
     "cel": [
      "felismered az álhírt és az adathalász levelet",
      "tudod, milyen jogaid vannak az adataiddal kapcsolatban"
     ],
     "b": [
      {
       "t": "p",
       "s": "**Hoax:** kitalált, ijesztő vagy megható üzenet, amely arra kér, hogy küldd tovább. **Álhír:** hírnek álcázott hamis tartalom. **Adathalászat** (phishing): ismert cég nevében kérik el az adataidat."
      },
      {
       "t": "h",
       "s": "Hogyan leplezd le az álhírt?"
      },
      {
       "t": "ul",
       "s": [
        "A cím dühöt vagy félelmet kelt.",
        "Nincs szerző, dátum, forrás.",
        "Más megbízható oldal nem ír róla.",
        "A képet máshol, más témában használták (fordított képkeresés)."
       ]
      },
      {
       "t": "h",
       "s": "Adathalász levél ismertetőjelei"
      },
      {
       "t": "p",
       "s": "Sürget („24 órán belül”), fenyeget, hibás a magyarsága, furcsa a feladó címe, és a link **máshová mutat**, mint amit kiír. Vidd fölé az egeret, és nézd meg!"
      },
      {
       "t": "h",
       "s": "GDPR: a jogaid"
      },
      {
       "t": "tab",
       "s": [
        [
         "Jog",
         "Mit kérhetsz?"
        ],
        [
         "hozzáférés",
         "mit tárolnak rólad"
        ],
        [
         "helyesbítés",
         "javítsák a hibásat"
        ],
        [
         "törlés („elfeledtetés”)",
         "töröljék, ha már nincs rá alap"
        ],
        [
         "adathordozhatóság",
         "add ki gépi formában"
        ],
        [
         "tiltakozás",
         "például reklám ellen"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Csak annyi adatot gyűjthetnek, amennyi a célhoz kell. Magyarországon a NAIH felügyeli."
      },
      {
       "t": "tipp",
       "s": "A digitális szakadék az a különbség, amely az internetet használni tudók és nem tudók között nyílik. Segíts a nagyszüleidnek!"
      }
     ],
     "gy": [
      {
       "f": "„Tisztelt Ügyfél! Bankkártyáját zároltuk. Kattintson 1 órán belül: www.bank-ellenorzes.info” Keress 3 gyanús jelet!",
       "m": [
        {
         "t": "p",
         "s": "Nem szólít a neveden; sürget; a domain nem a banké. Teendő: nem kattintasz, a bankot a saját alkalmazásán vagy a kártyán lévő számon éred el."
        }
       ]
      },
      {
       "f": "Egy verseny jelentkezési lapja kéri a neved, osztályod, és anyád születési nevét. Mi a gond?",
       "m": [
        {
         "t": "p",
         "s": "Az utolsó nem kell a verseny lebonyolításához, vagyis sérti az adattakarékosság elvét. Kérdezd meg, miért kérik."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi az adathalászat célja?",
       "v": [
        "megszerezni az adataidat",
        "halakról írni",
        "gyorsítani a gépet",
        "hírt terjeszteni"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik gyanús domain, ha a bank oldala mintabank.hu?",
       "v": [
        "mintabank.hu.belepes.info",
        "mintabank.hu",
        "www.mintabank.hu",
        "online.mintabank.hu"
       ],
       "m": "A valódi domaint hátulról olvasd: itt belepes.info."
      },
      {
       "t": "v",
       "k": "Melyik jogot adja a GDPR?",
       "v": [
        "kérheted az adataid törlését",
        "ingyen internetet",
        "más adatainak megtekintését",
        "reklám küldését"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "hoax",
       "m": "továbbküldésre buzdító kitalált üzenet"
      },
      {
       "f": "adathalászat (phishing)",
       "m": "személyes adatok megszerzése megtévesztéssel"
      },
      {
       "f": "digitális szakadék",
       "m": "egyenlőtlenség a digitális eszközök elérésében és használatában"
      }
     ]
    }
   ]
  },
  {
   "cim": "Programozás: ismétlés és függvények",
   "leckek": [
    {
     "id": "eddigjutottunktpusokselg41-48",
     "cim": "Eddig jutottunk: típusok és elágazások",
     "o": "41–48",
     "cel": [
      "átismétled a változót, a kiírást és az elágazást",
      "önállóan tervezel programot mondatszerű leírással"
     ],
     "b": [
      {
       "t": "kod",
       "ny": "py",
       "s": "évszám = 2027\nnév = 'Piroska'\nprint(név, évszám, sep=' – ')\nprint('három', 'pont', sep='...', end='!\\n')"
      },
      {
       "t": "p",
       "s": "A `sep` a részek közé, az `end` a kiírás végére kerül."
      },
      {
       "t": "tab",
       "s": [
        [
         "Típus",
         "Példa",
         "Átalakítás"
        ],
        [
         "str",
         "`'alma'`",
         "`str(5)` → `'5'`"
        ],
        [
         "int",
         "`42`",
         "`int('42')`"
        ],
        [
         "float",
         "`3.14`",
         "`float('3.14')`"
        ],
        [
         "bool",
         "`True`",
         "`bool(0)` → `False`"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Tervezz, aztán kódolj!"
      },
      {
       "t": "p",
       "s": "Feladat: hányadik születésnapját ünnepelte utoljára valaki? Mondatszerű leírás:"
      },
      {
       "t": "kod",
       "ny": "leiras",
       "s": "be: születési év, volt-e már idén születésnapja\nkor := idei év – születési év\nha nem volt még: kor := kor – 1\nki: kor"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "idei = 2027\név = int(input('Melyik évben születtél? '))\nvolt = input('Volt már idén születésnapod? (i/n) ')\nkor = idei - év\nif volt == 'n':\n    kor = kor - 1\nprint('A', kor, '. születésnapodat ünnepelted.')"
      },
      {
       "t": "tipp",
       "s": "Mindig próbáld ki a határeseteket is: 0, negatív szám, egyenlő értékek."
      }
     ],
     "gy": [
      {
       "f": "Kérd be egy ország népességét (fő) és területét (km²)! Írd ki, hogy ritkán (50 alatt), közepesen vagy sűrűn (200 felett) lakott!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "fő = int(input('Népesség (fő): '))\nkm2 = float(input('Terület (km²): '))\ns = fő / km2\nprint('Népsűrűség:', round(s, 1))\nif s < 50:\n    print('ritkán lakott')\nelif s <= 200:\n    print('közepesen lakott')\nelse:\n    print('sűrűn lakott')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "1000",
           "100"
          ],
          "ki": [
           "ritkán"
          ],
          "nem": [
           "közepesen",
           "sűrűn"
          ]
         },
         {
          "be": [
           "10000",
           "100"
          ],
          "ki": [
           "közepesen"
          ],
          "nem": [
           "ritkán",
           "sűrűn"
          ]
         },
         {
          "be": [
           "50000",
           "100"
          ],
          "ki": [
           "sűrűn"
          ],
          "nem": [
           "ritkán",
           "közepesen"
          ]
         }
        ],
        "n": "Előbb a népességet, aztán a területet kérd be! Írd ki a „ritkán”, „közepesen” vagy „sűrűn” szót!"
       }
      },
      {
       "f": "Két számnál döntsd el, hogy a kisebb osztója-e a nagyobbnak!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "a = int(input('Első: '))\nb = int(input('Második: '))\nif a > b:\n    a, b = b, a\nif a != 0 and b % a == 0:\n    print(a, 'osztója', b, '-nak/nek')\nelse:\n    print('nem osztója')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "3",
           "12"
          ],
          "ki": [
           "osztója"
          ],
          "nem": [
           "nem osztója"
          ]
         },
         {
          "be": [
           "12",
           "3"
          ],
          "ki": [
           "osztója"
          ],
          "nem": [
           "nem osztója"
          ]
         },
         {
          "be": [
           "5",
           "12"
          ],
          "ki": [
           "nem osztója"
          ]
         }
        ],
        "n": "A kiírásban „osztója” vagy „nem osztója” szerepeljen!"
       }
      },
      {
       "f": "Köszönj napszaknak megfelelően: 8-ig Jó reggelt, 18-ig Jó napot, utána Jó estét!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "óra = int(input('Hány óra van? '))\nif óra < 8:\n    print('Jó reggelt!')\nelif óra < 18:\n    print('Jó napot!')\nelse:\n    print('Jó estét!')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "7"
          ],
          "ki": [
           "jó reggelt"
          ],
          "nem": [
           "jó napot",
           "jó estét"
          ]
         },
         {
          "be": [
           "8"
          ],
          "ki": [
           "jó napot"
          ],
          "nem": [
           "jó reggelt",
           "jó estét"
          ]
         },
         {
          "be": [
           "17"
          ],
          "ki": [
           "jó napot"
          ]
         },
         {
          "be": [
           "18"
          ],
          "ki": [
           "jó estét"
          ],
          "nem": [
           "jó napot"
          ]
         }
        ]
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mit ír ki? `print(1, 2, sep='-')`",
       "v": [
        "1-2",
        "1 2",
        "3",
        "-1"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mennyi `int('12') + 3`?",
       "v": [
        "15",
        "123",
        "hibát ad",
        "12.3"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hogyan cserélsz fel két változót Pythonban?",
       "v": [
        "`a, b = b, a`",
        "`a = b`",
        "`a == b`",
        "`swap a b`"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mit ír ki a print(17 // 5)?",
       "v": [
        "3"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "mondatszerű leírás",
       "m": "az algoritmus megadása programnyelvtől független, rövid mondatokkal"
      },
      {
       "f": "folyamatábra",
       "m": "az algoritmus lépéseinek rajzos ábrázolása"
      }
     ]
    },
    {
     "id": "ciklusoklistkszvegek49-54",
     "cim": "Ciklusok, listák, szövegek",
     "o": "49–54",
     "cel": [
      "kiválasztod, for vagy while kell",
      "szövegeket darabolsz és vizsgálsz"
     ],
     "b": [
      {
       "t": "tab",
       "s": [
        [
         "Ha…",
         "akkor…"
        ],
        [
         "előre tudod, hányszor, vagy végigmész valamin",
         "for"
        ],
        [
         "egy feltétel dönti el, meddig",
         "while"
        ]
       ]
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "for szám in range(3, 31, 3):\n    print(szám, end=' ')"
      },
      {
       "t": "p",
       "s": "`range(kezdet, vég, lépés)`: a vég **már nincs benne**."
      },
      {
       "t": "h",
       "s": "A szöveg is bejárható"
      },
      {
       "t": "p",
       "s": "A szöveg olyan, mint egy betűkből álló lista, csak nem módosítható helyben."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "szó = 'programozás'\nprint(szó[0], szó[-1], len(szó))\nprint(szó[0:4])\nprint(szó.upper())\nprint('a' in szó)\nprint(szó.replace('o', 'ö'))\nfor betű in szó:\n    print(betű, end='.')"
      },
      {
       "t": "h",
       "s": "Darabolás és összefűzés"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "mondat = 'A kerek erdőben jártam'\nszavak = mondat.split()\nprint(szavak)\nprint(len(szavak), 'szó')\nprint('-'.join(szavak))"
      },
      {
       "t": "hiba",
       "s": "A `szó[0] = 'P'` hibát ad, mert a szöveg nem írható át. Új szöveget készíts: `szó = 'P' + szó[1:]`."
      }
     ],
     "gy": [
      {
       "f": "1 és 100 között hány 3-mal osztható szám van? Oldd meg for ciklussal!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "db = 0\nfor szám in range(1, 101):\n    if szám % 3 == 0:\n        db += 1\nprint(db)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           33
          ]
         }
        ]
       }
      },
      {
       "f": "Kérj mondatokat üres sorig, és mindegyikről írd ki, hány szóból áll!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "mondat = input('Mondat: ')\nwhile mondat != '':\n    print(len(mondat.split()), 'szó')\n    mondat = input('Mondat: ')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "Ez egy mondat",
           "Szia",
           ""
          ],
          "ki": [
           3,
           1
          ],
          "sor": 1
         },
         {
          "be": [
           "a b c d e",
           ""
          ],
          "ki": [
           5
          ]
         }
        ]
       }
      },
      {
       "f": "Írd ki egy szó magánhangzóinak számát!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "szó = input('Szó: ')\ndb = 0\nfor betű in szó.lower():\n    if betű in 'aáeéiíoóöőuúüű':\n        db += 1\nprint(db)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "programozás"
          ],
          "ki": [
           4
          ]
         },
         {
          "be": [
           "Alma"
          ],
          "ki": [
           2
          ]
         },
         {
          "be": [
           "krk"
          ],
          "ki": [
           0
          ]
         }
        ],
        "n": "A nagybetűs magánhangzó is számít!"
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mit ad: `'Szeged'[0:2]`?",
       "v": [
        "Sz",
        "Sze",
        "S",
        "ze"
       ],
       "m": "A 2. indexű már nincs benne."
      },
      {
       "t": "v",
       "k": "Mit ad: `'a b c'.split()`?",
       "v": [
        "['a', 'b', 'c']",
        "'abc'",
        "3",
        "['a b c']"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mely számokat adja a range(2, 10, 3)?",
       "v": [
        "2, 5, 8",
        "2, 5, 8, 11",
        "3, 6, 9",
        "2, 3, 4"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Hány elemet ad a range(5, 15)?",
       "v": [
        "10"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "split",
       "m": "a szöveget szavakra vagy elválasztójel mentén darabolja listává"
      },
      {
       "f": "join",
       "m": "a lista elemeit egy szöveggé fűzi össze"
      }
     ]
    },
    {
     "id": "eljrsoksfggvnyek55-66",
     "cim": "Eljárások és függvények",
     "o": "55–66",
     "cel": [
      "eljárást és függvényt írsz paraméterrel",
      "tudod, mi a különbség a kiírás és a visszaadás között"
     ],
     "b": [
      {
       "t": "p",
       "s": "Ha ugyanazt többször csinálod, adj neki nevet! Az **eljárás** elvégez valamit, a **függvény** ki is számol és **visszaad** egy értéket (`return`)."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "def aláhúzva_kiír(szöveg):\n    print(szöveg)\n    print('-' * len(szöveg))\n\ndef összead(a, b):\n    return a + b\n\naláhúzva_kiír('Eredmények')\nx = összead(2, 3)\nprint(x * 10)"
      },
      {
       "t": "ul",
       "s": [
        "A `def` csak **megtanítja** a gépnek; futtatni a nevével és zárójellel kell.",
        "A **paraméter** a bemenő doboz neve, híváskor kap értéket.",
        "A függvényen belüli változó **helyi**: kívül nem létezik."
       ]
      },
      {
       "t": "hiba",
       "s": "Ha return helyett print van a függvényben, a képernyőn látod az eredményt, de nem tudsz vele tovább számolni: `None` jön vissza."
      },
      {
       "t": "h",
       "s": "Névelő-függvény"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "def névelő(szó):\n    if szó[0].lower() in 'aáeéiíoóöőuúüű':\n        return 'az'\n    return 'a'\n\nfor szó in ['alma', 'körte', 'eper']:\n    print(névelő(szó), szó)"
      },
      {
       "t": "h",
       "s": "Hangrend"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "def hangrend(szó):\n    mély = magas = False\n    for b in szó.lower():\n        if b in 'aáoóuú':\n            mély = True\n        elif b in 'eéiíöőüű':\n            magas = True\n    if mély and magas:\n        return 'vegyes'\n    if mély:\n        return 'mély'\n    if magas:\n        return 'magas'\n    return 'nincs magánhangzó'\n\nfor sz in ['kutya', 'egér', 'teáskanna']:\n    print(sz, hangrend(sz))"
      }
     ],
     "gy": [
      {
       "f": "Írj eljárást, amely kiírja egy számról, hogy pozitív, negatív vagy nulla!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "def előjel_kiír(szám):\n    if szám > 0:\n        print('pozitív')\n    elif szám < 0:\n        print('negatív')\n    else:\n        print('nulla')\n\nfor n in [5, -2, 0]:\n    előjel_kiír(n)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "def előjel_kiír(szám):\n    ",
        "t": [
         {
          "ki": [
           "pozitív"
          ],
          "nem": [
           "negatív",
           "nulla"
          ],
          "hiv": "előjel_kiír(5)"
         },
         {
          "ki": [
           "negatív"
          ],
          "nem": [
           "pozitív"
          ],
          "hiv": "előjel_kiír(-2)"
         },
         {
          "ki": [
           "nulla"
          ],
          "nem": [
           "pozitív",
           "negatív"
          ],
          "hiv": "előjel_kiír(0)"
         }
        ],
        "n": "Az eljárás neve: előjel_kiír(szám)"
       }
      },
      {
       "f": "Írj monogram függvényt! Kiss Anna → K. A. A „Gyenes Éva” legyen Gy. É.",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "def monogram(név):\n    eredmény = []\n    for rész in név.split():\n        if rész[:2] in ['Cs', 'Gy', 'Ly', 'Ny', 'Sz', 'Ty', 'Zs', 'Dz']:\n            eredmény.append(rész[:2] + '.')\n        else:\n            eredmény.append(rész[0] + '.')\n    return ' '.join(eredmény)\n\nprint(monogram('Kiss Anna'))\nprint(monogram('Gyenes Éva'))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "def monogram(név):\n    ",
        "t": [
         {
          "ki": [
           "K. A."
          ],
          "hiv": "print(monogram('Kiss Anna'))"
         },
         {
          "ki": [
           "Gy. É."
          ],
          "hiv": "print(monogram('Gyenes Éva'))"
         },
         {
          "ki": [
           "Sz. N. Zs."
          ],
          "hiv": "print(monogram('Szabó Nagy Zsófia'))"
         }
        ],
        "n": "A függvény adja vissza (return) a monogramot!"
       }
      },
      {
       "f": "Írj ako(a, b) függvényt, amely a legnagyobb közös osztót adja vissza!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "def ako(a, b):\n    while b != 0:\n        a, b = b, a % b\n    return a\n\nprint(ako(48, 36))"
        },
        {
         "t": "p",
         "s": "Ez az euklideszi algoritmus: a nagyobbat mindig a maradékra cseréli."
        }
       ],
       "e": {
        "ny": "py",
        "k": "def ako(a, b):\n    ",
        "t": [
         {
          "ki": [
           12
          ],
          "hiv": "print(ako(48, 36))"
         },
         {
          "ki": [
           1
          ],
          "hiv": "print(ako(17, 5))"
         },
         {
          "ki": [
           10
          ],
          "hiv": "print(ako(10, 100))"
         }
        ],
        "n": "A függvény adja vissza (return) az eredményt!"
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi a függvény ismertetőjele?",
       "v": [
        "visszatérési értéke van (return)",
        "kiír valamit",
        "mindig van paramétere",
        "hosszabb"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad vissza egy return nélküli függvény?",
       "v": [
        "None",
        "0",
        "hibát",
        "az utolsó változót"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mikor fut le a def alatti kód?",
       "v": [
        "amikor meghívjuk a nevével",
        "azonnal, a def sornál",
        "sosem",
        "a program végén"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Melyik kulcsszóval ad vissza értéket a függvény?",
       "v": [
        "return"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "eljárás",
       "m": "névvel ellátott programrész, amely elvégez valamit"
      },
      {
       "f": "függvény",
       "m": "értéket visszaadó alprogram"
      },
      {
       "f": "paraméter",
       "m": "az alprogram bemenő adata"
      }
     ]
    }
   ]
  },
  {
   "cim": "Típusalgoritmusok",
   "leckek": [
    {
     "id": "sszegzstlageldntskivlasz67-70",
     "cim": "Összegzés, átlag, eldöntés, kiválasztás",
     "o": "67–70",
     "cel": [
      "felismered, melyik típusalgoritmus kell a feladathoz",
      "részletesen és röviden is megírod"
     ],
     "b": [
      {
       "t": "p",
       "s": "A **típusalgoritmus** (programozási tétel) bevált recept gyakori feladatokra. Lépkedd végig az ábrát!"
      },
      {
       "t": "abra",
       "s": "tipus"
      },
      {
       "t": "tab",
       "s": [
        [
         "Kérdés",
         "Algoritmus",
         "Eredmény"
        ],
        [
         "Mennyi összesen? Átlagosan?",
         "sorozatszámítás",
         "szám"
        ],
        [
         "Van-e ilyen?",
         "eldöntés",
         "igaz/hamis"
        ],
        [
         "Tudom, hogy van. Hol?",
         "kiválasztás",
         "sorszám vagy érték"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Sorozatszámítás"
      },
      {
       "t": "p",
       "s": "Egy taxis fuvarjainak bevételei:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "bevételek = [12, 5, 8, 23, 7]\nösszeg = 0\nfor b in bevételek:\n    összeg += b\nprint('Összesen:', összeg)\nprint('Átlag:', összeg / len(bevételek))\nprint('Röviden:', sum(bevételek))"
      },
      {
       "t": "h",
       "s": "Eldöntés"
      },
      {
       "t": "p",
       "s": "Volt-e 20-nál nagyobb fuvar? Az első találatnál **break**: fölösleges tovább keresni."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "bevételek = [12, 5, 8, 23, 7]\nvolt = False\nfor b in bevételek:\n    if b > 20:\n        volt = True\n        break\nprint(volt)\nprint(8 in bevételek)"
      },
      {
       "t": "h",
       "s": "Kiválasztás"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "bevételek = [12, 5, 8, 23, 7]\nfor i in range(len(bevételek)):\n    if bevételek[i] == 8:\n        break\nprint(i + 1, '. fuvar')\nprint(bevételek.index(8) + 1, '. fuvar')"
      },
      {
       "t": "tipp",
       "s": "A rövid formák (sum, in, index) csak akkor jók, ha **minden elemet** vagy **pontos értéket** nézel. Feltételhez a hosszabb forma kell."
      },
      {
       "t": "hiba",
       "s": "Az eldöntésnél ne írj `else: volt = False` ágat! Az utolsó elem felülírná a korábbi találatot."
      }
     ],
     "gy": [
      {
       "f": "Egy róka libái: 2.5, 3.2, 1.9, 4.1 kg. Mennyi az átlag, és van-e 4 kg-nál nehezebb?",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "libák = [2.5, 3.2, 1.9, 4.1]\nprint('Átlag:', round(sum(libák) / len(libák), 2))\nvan = False\nfor l in libák:\n    if l > 4:\n        van = True\n        break\nprint('Van 4 kg feletti:', van)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "libák = [2.5, 3.2, 1.9, 4.1]\n",
        "t": [
         {
          "ki": [
           2.925
          ]
         }
        ],
        "n": "Az átlagot és azt is írd ki, hogy van-e (True vagy igen, van)!"
       }
      },
      {
       "f": "Add össze csak a páros számokat a [3, 8, 5, 10, 4] listában!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "összeg = 0\nfor sz in [3, 8, 5, 10, 4]:\n    if sz % 2 == 0:\n        összeg += sz\nprint(összeg)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "számok = [3, 8, 5, 10, 4]\n",
        "t": [
         {
          "ki": [
           22
          ]
         }
        ]
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "„Volt-e kettes a félévben?” Melyik algoritmus?",
       "v": [
        "eldöntés",
        "összegzés",
        "megszámolás",
        "maximumkiválasztás"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért kell a break az eldöntésnél?",
       "v": [
        "az első találat után nincs mit keresni",
        "különben hibát ad",
        "hogy több találat legyen",
        "hogy nullázza a listát"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi az összeg kezdőértéke?",
       "v": [
        "0",
        "1",
        "az első elem kétszerese",
        "None"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mennyi sum([4, 6, 10])?",
       "v": [
        "20"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "típusalgoritmus",
       "m": "gyakori feladatot megoldó, bevált algoritmus, más néven programozási tétel"
      },
      {
       "f": "sorozatszámítás",
       "m": "a sorozat elemeiből egy érték, például összeg képzése"
      },
      {
       "f": "eldöntés",
       "m": "van-e adott tulajdonságú elem"
      },
      {
       "f": "kiválasztás",
       "m": "a biztosan létező adott tulajdonságú elem megkeresése"
      }
     ]
    },
    {
     "id": "keressmegszmolsmaximum71-80",
     "cim": "Keresés, megszámolás, maximum",
     "o": "71–80",
     "cel": [
      "keresel úgy, hogy lehet, hogy nincs találat",
      "megszámolsz, és legnagyobbat, legkisebbet választasz"
     ],
     "b": [
      {
       "t": "tab",
       "s": [
        [
         "Kérdés",
         "Algoritmus"
        ],
        [
         "Van-e, és ha igen, hol?",
         "keresés = eldöntés + kiválasztás"
        ],
        [
         "Hány ilyen van?",
         "megszámolás"
        ],
        [
         "Melyik a legnagyobb?",
         "maximumkiválasztás"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Keresés"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "számlák = [6.5, 12.0, 8.2, 15.5]\nhol = None\nfor i in range(len(számlák)):\n    if számlák[i] > 10:\n        hol = i\n        break\nif hol is None:\n    print('Nem volt ilyen vendég.')\nelse:\n    print(hol + 1, '. vendég')"
      },
      {
       "t": "p",
       "s": "A `None` jelentése: „semmi”. Azért jobb, mint a 0, mert a 0 érvényes sorszám."
      },
      {
       "t": "h",
       "s": "Megszámolás"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "számlák = [6.5, 12.0, 8.2, 15.5]\ndb = 0\nfor sz in számlák:\n    if sz > 10:\n        db += 1\nprint(db, 'vendég fizetett 10 fontnál többet')"
      },
      {
       "t": "h",
       "s": "Maximum- és minimumkiválasztás"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "számlák = [6.5, 12.0, 8.2, 15.5]\nlegnagyobb = számlák[0]\nfor sz in számlák:\n    if sz > legnagyobb:\n        legnagyobb = sz\nprint(legnagyobb, max(számlák), min(számlák))\nprint('Hányadik:', számlák.index(max(számlák)) + 1)"
      },
      {
       "t": "hiba",
       "s": "Ha a kezdőérték 0, negatív számok között hibás a maximum. Kezdj mindig az **első elemmel**!"
      },
      {
       "t": "tipp",
       "s": "Az **utolsó** találathoz hagyd ki a break-et: a későbbi találat felülírja a korábbit. Vagy járd be hátulról."
      }
     ],
     "gy": [
      {
       "f": "Hőmérsékletek: -3, -8, -1, -5. Melyik nap volt a legmelegebb?",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "h = [-3, -8, -1, -5]\nlegjobb = 0\nfor i in range(len(h)):\n    if h[i] > h[legjobb]:\n        legjobb = i\nprint(legjobb + 1, '. nap,', h[legjobb], 'fok')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "h = [-3, -8, -1, -5]\n",
        "t": [
         {
          "ki": [
           3,
           -1
          ]
         }
        ],
        "n": "Írd ki a nap sorszámát (1-től) és a hőmérsékletet!"
       }
      },
      {
       "f": "Egy szövegben hány szó végén áll mondatvégi írásjel?",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "szöveg = 'Én elmentem a vásárba. Vettem egy tyúkot! Mit mond?'\ndb = 0\nfor szó in szöveg.split():\n    if szó[-1] in '.!?':\n        db += 1\nprint(db)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "szöveg = 'Én elmentem a vásárba. Vettem egy tyúkot! Mit mond?'\n",
        "t": [
         {
          "ki": [
           3
          ]
         }
        ]
       }
      },
      {
       "f": "Melyik algoritmus kell? a) Hány liba nehezebb 3 kg-nál? b) Volt-e 1 kg alatti, és hányadik? c) Mennyi a könnyűek összsúlya?",
       "m": [
        {
         "t": "p",
         "s": "a) megszámolás, b) keresés, c) sorozatszámítás feltétellel."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mivel jelöljük, hogy nincs találat?",
       "v": [
        "None",
        "0",
        "1",
        "-0"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért az első elemmel indul a maximum?",
       "v": [
        "negatív számokra is jó legyen",
        "gyorsabb",
        "kötelező a nyelvben",
        "mert az a legnagyobb"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hogyan kapod az utolsó találatot?",
       "v": [
        "nem írsz break-et",
        "kettőt írsz",
        "None-t adsz vissza",
        "nullával kezdesz"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mennyi max([3, -7, 9, 2])?",
       "v": [
        "9"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "keresés",
       "m": "eldönti, van-e adott elem, és megadja a helyét"
      },
      {
       "f": "megszámolás",
       "m": "az adott tulajdonságú elemek darabszáma"
      },
      {
       "f": "None",
       "m": "a Python „nincs érték” jele"
      }
     ]
    }
   ]
  },
  {
   "cim": "Összetett adatszerkezetek",
   "leckek": [
    {
     "id": "ktdimenzislistk81-84",
     "cim": "Kétdimenziós listák",
     "o": "81–84",
     "cel": [
      "táblázatszerű adatot tárolsz listák listájában",
      "sorok és oszlopok szerint is összesítesz"
     ],
     "b": [
      {
       "t": "p",
       "s": "A sima lista egy sor. Ha minden eleme maga is lista, táblázatot kapsz."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "jelenlét = [\n    ['Anna', 1, 1, 0, 1],\n    ['Bence', 1, 0, 0, 1],\n    ['Csilla', 1, 1, 1, 1],\n]\nprint(jelenlét[1])\nprint(jelenlét[1][0])\nprint(jelenlét[0][3])"
      },
      {
       "t": "p",
       "s": "Az **első index a sor, a második az oszlop**. Mindkettő 0-tól indul."
      },
      {
       "t": "h",
       "s": "Soronként: ki hányszor volt itt?"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "jelenlét = [['Anna', 1, 1, 0, 1], ['Bence', 1, 0, 0, 1], ['Csilla', 1, 1, 1, 1]]\nfor sor in jelenlét:\n    print(sor[0], sum(sor[1:]))"
      },
      {
       "t": "h",
       "s": "Oszloponként: melyik nap volt itt mindenki?"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "jelenlét = [['Anna', 1, 1, 0, 1], ['Bence', 1, 0, 0, 1], ['Csilla', 1, 1, 1, 1]]\nfor nap in range(1, 5):\n    db = 0\n    for sor in jelenlét:\n        db += sor[nap]\n    if db == len(jelenlét):\n        print(nap, '. nap')"
      },
      {
       "t": "tipp",
       "s": "Soronként egyszerű, mert a sor maga egy lista. Oszloponként a külső ciklus az oszlopon megy."
      }
     ],
     "gy": [
      {
       "f": "Ki volt jelen a legtöbbször?",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "jelenlét = [['Anna', 1, 1, 0, 1], ['Bence', 1, 0, 0, 1], ['Csilla', 1, 1, 1, 1]]\nlegtöbb = -1\nki = ''\nfor sor in jelenlét:\n    if sum(sor[1:]) > legtöbb:\n        legtöbb = sum(sor[1:])\n        ki = sor[0]\nprint(ki, legtöbb)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "jelenlét = [['Anna', 1, 1, 0, 1], ['Bence', 1, 0, 0, 1], ['Csilla', 1, 1, 1, 1]]\n",
        "t": [
         {
          "ki": [
           "Csilla"
          ],
          "nem": [
           "Anna",
           "Bence"
          ]
         }
        ]
       }
      },
      {
       "f": "Két bolt napi bevételei: [[120, 90, 150], [80, 200, 60]]. Mennyi az összes bevétel, és melyik napon volt a legnagyobb a két bolt közti különbség?",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "b = [[120, 90, 150], [80, 200, 60]]\nprint(sum(b[0]) + sum(b[1]))\nlegjobb = 0\nfor n in range(3):\n    if abs(b[0][n] - b[1][n]) > abs(b[0][legjobb] - b[1][legjobb]):\n        legjobb = n\nprint(legjobb + 1, '. nap')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "b = [[120, 90, 150], [80, 200, 60]]\n",
        "t": [
         {
          "ki": [
           700,
           2
          ]
         }
        ],
        "n": "Írd ki az összes bevételt és a nap sorszámát (1-től)!"
       }
      }
     ],
     "k": [
      {
       "t": "be",
       "k": "t = [[1, 2], [3, 4], [5, 6]]. Mennyi t[2][0]?",
       "v": [
        "5"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad len(t), ha t = [[1, 2], [3, 4], [5, 6]]?",
       "v": [
        "3",
        "6",
        "2",
        "1"
       ],
       "m": "A sorok számát."
      },
      {
       "t": "v",
       "k": "Mit jelent a második index?",
       "v": [
        "az oszlopot",
        "a sort",
        "az elemszámot",
        "a típust"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent a sor[1:]?",
       "v": [
        "az első elem kivételével mindent",
        "csak az első elemet",
        "az utolsót",
        "az egész sort"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "kétdimenziós lista",
       "m": "listákat tartalmazó lista, táblázatszerű adatszerkezet"
      }
     ]
    },
    {
     "id": "sztrak85-90",
     "cim": "Szótárak",
     "o": "85–90",
     "cel": [
      "kulcs–érték párokban tárolsz adatot",
      "objektumokat írsz le szótárral, és feldolgozod őket"
     ],
     "b": [
      {
       "t": "p",
       "s": "A listában sorszám szerint, a **szótárban** név (kulcs) szerint keresel."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "szótár = {'alma': 'apple', 'fa': 'tree', 'kacsa': 'duck'}\nprint(szótár['fa'])\nszótár['hat'] = 'six'\nprint(len(szótár))\nfor magyar, angol in szótár.items():\n    print(magyar, '→', angol)\nprint('kutya' in szótár)\nprint(szótár.get('kutya', 'nincs ilyen szó'))"
      },
      {
       "t": "ul",
       "s": [
        "Egy kulcs csak egyszer szerepelhet; új értékadás felülírja.",
        "`keys()` a kulcsok, `values()` az értékek, `items()` a párok."
       ]
      },
      {
       "t": "hiba",
       "s": "`szótár['kutya']` KeyError hibát ad, ha nincs ilyen kulcs. Előtte kérdezd meg `in`-nel, vagy használd a `get`-et."
      },
      {
       "t": "h",
       "s": "Objektumok szótárban"
      },
      {
       "t": "p",
       "s": "A `diák['kor']` sokkal beszédesebb, mint a `diák[2]`:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "osztály = [\n    {'név': 'Anna', 'nem': 'lány', 'kor': 16},\n    {'név': 'Bence', 'nem': 'fiú', 'kor': 15},\n    {'név': 'Csilla', 'nem': 'lány', 'kor': 17},\n]\nösszeg = 0\nlányok = 0\nfor d in osztály:\n    összeg += d['kor']\n    if d['nem'] == 'lány':\n        lányok += 1\nprint('Átlagéletkor:', összeg / len(osztály))\nprint('Lányok:', lányok, 'fiúk:', len(osztály) - lányok)"
      },
      {
       "t": "h",
       "s": "Számolás szótárral"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "szöveg = 'abrakadabra'\ndb = {}\nfor b in szöveg:\n    db[b] = db.get(b, 0) + 1\nprint(db)"
      }
     ],
     "gy": [
      {
       "f": "Írj szótárprogramot, amely üres sorig kérdezi a magyar szavakat, és kiírja az angolt!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "szótár = {'asztal': 'table', 'kacsa': 'duck', 'papucs': 'slippers'}\nszó = input('Magyar szó: ')\nwhile szó != '':\n    if szó in szótár:\n        print(szótár[szó])\n    else:\n        print('Ezt még nem tudom.')\n    szó = input('Magyar szó: ')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "szótár = {'asztal': 'table', 'kacsa': 'duck', 'papucs': 'slippers'}\n",
        "t": [
         {
          "be": [
           "kacsa",
           "asztal",
           ""
          ],
          "ki": [
           "duck",
           "table"
          ],
          "nem": [
           "nem tudom"
          ]
         },
         {
          "be": [
           "ház",
           ""
          ],
          "ki": [
           "nem tudom"
          ]
         }
        ],
        "n": "Az ismeretlen szóra írd ki: Ezt még nem tudom."
       }
      },
      {
       "f": "Országok népessége két évben: {'A': [900, 950], 'B': [500, 480]}. Hol csökkent?",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "n = {'A': [900, 950], 'B': [500, 480]}\nfor ország, adat in n.items():\n    if adat[1] < adat[0]:\n        print(ország)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "n = {'A': [900, 950], 'B': [500, 480]}\n",
        "t": [
         {
          "ki": [
           "B"
          ],
          "nem": [
           "A"
          ]
         }
        ]
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi szerint keresünk a szótárban?",
       "v": [
        "kulcs szerint",
        "sorszám szerint",
        "érték szerint",
        "ábécérendben"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi történik, ha létező kulcsnak új értéket adsz?",
       "v": [
        "felülíródik",
        "kettő lesz belőle",
        "hiba",
        "figyelmen kívül marad"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad az items()?",
       "v": [
        "kulcs–érték párokat",
        "csak kulcsokat",
        "elemszámot",
        "rendezett listát"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "d = {'a': 1, 'b': 5}. Mennyi d['b']?",
       "v": [
        "5"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "szótár",
       "m": "kulcs–érték párokat tároló adatszerkezet"
      },
      {
       "f": "kulcs",
       "m": "a szótár egyedi azonosítója, amellyel az értéket elérjük"
      }
     ]
    }
   ]
  },
  {
   "cim": "Adatbázisok alapjai",
   "leckek": [
    {
     "id": "adattblarekordszrs91-95",
     "cim": "Adat, tábla, rekord, szűrés",
     "o": "91–95",
     "cel": [
      "megkülönbözteted a mezőt, a rekordot és a kulcsot",
      "tudod, mikor kell rendezni, mikor szűrni"
     ],
     "b": [
      {
       "t": "p",
       "s": "A világot jellemzőkkel írjuk le. Egy könyv: szerző, cím, kiadás éve. Ha sok könyvet táblázatba írunk:"
      },
      {
       "t": "ul",
       "s": [
        "**Mező** (oszlop): egy jellemző, például a cím.",
        "**Rekord** (sor): egy dolog minden adata.",
        "**Kulcs:** olyan mező, amely egyértelműen azonosít, például ISBN vagy oktatási azonosító."
       ]
      },
      {
       "t": "p",
       "s": "Az **adat** önmagában: 38,9. **Információ** lesz belőle, ha értelmet kap: Peti láza 38,9 °C, tehát orvoshoz kell mennie."
      },
      {
       "t": "h",
       "s": "Vágjunk utat az adatdzsungelben!"
      },
      {
       "t": "p",
       "s": "**Rendezés:** minden megmarad, csak a sorrend változik. **Szűrés:** csak a feltételnek megfelelő rekordok látszanak. **Csoportosítás:** az azonosakat együtt kezeljük."
      },
      {
       "t": "tab",
       "s": [
        [
         "Helyzet",
         "Rendezési szempont"
        ],
        [
         "osztálynévsor",
         "ábécé"
        ],
        [
         "webáruház",
         "ár"
        ],
        [
         "menetrend",
         "indulási idő"
        ]
       ]
      },
      {
       "t": "tipp",
       "s": "Többszintű rendezés: előbb vezetéknév, azonos vezetéknévnél keresztnév szerint."
      },
      {
       "t": "hiba",
       "s": "A név nem jó kulcs! Két Nagy Anna is járhat ugyanabba az osztályba."
      }
     ],
     "gy": [
      {
       "f": "Tervezz táblát az iskolai könyvtár kölcsönzéseihez! Mik a mezők, és mi a kulcs?",
       "m": [
        {
         "t": "p",
         "s": "Kölcsönzés: **azonosító** (kulcs), diák oktatási azonosítója, könyv leltári száma, kölcsönzés dátuma, visszahozás dátuma."
        }
       ]
      },
      {
       "f": "Használt telefont keresel egy webáruházban 60 000 Ft alatt, a legújabbal kezdve. Mi a szűrés és mi a rendezés?",
       "m": [
        {
         "t": "p",
         "s": "Szűrés: kategória = telefon, ár < 60 000. Rendezés: gyártási év szerint csökkenő."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi a rekord?",
       "v": [
        "egy sor, egy dolog összes adata",
        "egy oszlop",
        "az egész adatbázis",
        "a táblázat neve"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik jó kulcs egy diáknál?",
       "v": [
        "oktatási azonosító",
        "név",
        "születési hely",
        "kedvenc tantárgy"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi igaz a rendezésre?",
       "v": [
        "nem vész el rekord",
        "csak egy rekord marad",
        "törli az üres sorokat",
        "új mezőt hoz létre"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "rekord",
       "m": "a tábla egy sora: egy egyed összes adata"
      },
      {
       "f": "mező",
       "m": "a tábla egy oszlopa: egy tulajdonság"
      },
      {
       "f": "elsődleges kulcs",
       "m": "a rekordot egyértelműen azonosító mező"
      }
     ]
    },
    {
     "id": "logikaslekrdezs96-104",
     "cim": "Logika és lekérdezés",
     "o": "96–104",
     "cel": [
      "eldöntöd egy összetett állítás igazságát",
      "helyesen használod az ÉS, VAGY, NEM műveletet kereséskor"
     ],
     "b": [
      {
       "t": "p",
       "s": "**Állítás** az a kijelentő mondat, amely egyértelműen igaz vagy hamis. „Menj ki a postáért!” nem állítás."
      },
      {
       "t": "abra",
       "s": "logika"
      },
      {
       "t": "ul",
       "s": [
        "**ÉS:** csak akkor igaz, ha mindkettő igaz.",
        "**VAGY:** csak akkor hamis, ha mindkettő hamis (megengedő vagy).",
        "**NEM:** megfordítja."
       ]
      },
      {
       "t": "p",
       "s": "Vedd észre: „NEM (A ÉS B)” mindig ugyanaz, mint „(NEM A) VAGY (NEM B)”. Ez a **De Morgan-azonosság**."
      },
      {
       "t": "hiba",
       "s": "A hétköznapi „a barna **és** a fekete kutyákat keresem” adatbázisban **VAGY**: `szín = barna VAGY szín = fekete`. Egy kutya színe nem lehet egyszerre mindkét érték."
      },
      {
       "t": "h",
       "s": "Adatbázis mindenhol"
      },
      {
       "t": "p",
       "s": "A KRÉTA, a közösségi oldalak és a webáruházak mögött mind adatbázis van. Az **adatbázis-kezelő** (Access, MySQL, PostgreSQL) tárolja és kiszolgálja az adatot."
      },
      {
       "t": "ul",
       "s": [
        "**Számított mező:** nem tároljuk, kiszámoljuk, például életkor a születési dátumból.",
        "**Aggregáló lekérdezés:** sok sorból egy érték: összeg, átlag, darab, minimum, maximum.",
        "**Jelentés:** a lekérdezés eredménye nyomtatható formában."
       ]
      }
     ],
     "gy": [
      {
       "f": "Konferencia résztvevői: írd le feltétellel! a) Szegediek, akik vegetáriánusok. b) Akik angolul vagy németül beszélnek. c) Akik nem kértek szállást.",
       "m": [
        {
         "t": "p",
         "s": "a) város = Szeged ÉS vegetáriánus. b) nyelv = angol VAGY nyelv = német. c) NEM kért szállást."
        }
       ]
      },
      {
       "f": "Tagadd: „Minden diák hozott ebédet.”",
       "m": [
        {
         "t": "p",
         "s": "„Van olyan diák, aki nem hozott ebédet.” (Nem az, hogy senki sem hozott!)"
        }
       ]
      },
      {
       "f": "Ellenőrizd Pythonnal a De Morgan-azonosságot!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "for a in [True, False]:\n    for b in [True, False]:\n        print(a, b, (not (a and b)) == ((not a) or (not b)))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           "true",
           "true",
           "true",
           "true"
          ],
          "sor": 1
         }
        ],
        "n": "Mind a négy esetre írj ki egy sort, a végén True vagy False értékkel!"
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mikor igaz az „A VAGY B”?",
       "v": [
        "ha legalább az egyik igaz",
        "csak ha mindkettő igaz",
        "csak ha pontosan egy igaz",
        "sosem"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik állítás?",
       "v": [
        "Budapest Magyarország fővárosa.",
        "Gyere ide!",
        "Hány óra van?",
        "Bárcsak nyár lenne!"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a „NEM (piros ÉS nagy)”?",
       "v": [
        "nem piros VAGY nem nagy",
        "nem piros ÉS nem nagy",
        "piros VAGY nagy",
        "piros ÉS nem nagy"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik legyen számított mező?",
       "v": [
        "életkor",
        "születési dátum",
        "név",
        "lakcím"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "állítás",
       "m": "egyértelműen igaz vagy hamis kijelentés"
      },
      {
       "f": "De Morgan-azonosság",
       "m": "NEM(A ÉS B) = (NEM A) VAGY (NEM B), és fordítva"
      },
      {
       "f": "aggregálás",
       "m": "több értékből egy összesített érték képzése"
      }
     ]
    }
   ]
  },
  {
   "cim": "Digitális eszközök",
   "leckek": [
    {
     "id": "hardversvsrlsidnts105-116",
     "cim": "Hardver és vásárlási döntés",
     "o": "105–116",
     "cel": [
      "összehasonlítasz két gépet az adataik alapján",
      "ismered a be- és kiviteli eszközöket"
     ],
     "b": [
      {
       "t": "abra",
       "s": "neumann"
      },
      {
       "t": "p",
       "s": "A Neumann-elvek (tárolt program, kettes számrendszer, univerzális gép) ma is élnek, de a több **mag** egyszerre több utasítássort is végrehajt."
      },
      {
       "t": "h",
       "s": "Perifériák"
      },
      {
       "t": "ul",
       "s": [
        "**Bemenet:** billentyűzet, egér, érintőképernyő, mikrofon, kamera, szkenner, digitális toll.",
        "**Kimenet:** monitor, projektor, nyomtató, hangszóró.",
        "**Mindkettő:** érintőképernyő, multifunkciós nyomtató."
       ]
      },
      {
       "t": "p",
       "s": "A QWERTZ billentyűzet az írógépektől maradt ránk: a kiosztást úgy tervezték, hogy a karok ritkábban akadjanak össze."
      },
      {
       "t": "h",
       "s": "Számítsd ki!"
      },
      {
       "t": "p",
       "s": "Képpontsűrűség (ppi) = átló képpontban / átló hüvelykben. Egy 15,6 colos Full HD kijelzőnél √(1920² + 1080²) ≈ 2203, 2203 / 15,6 ≈ **141 ppi**."
      },
      {
       "t": "tab",
       "s": [
        [
         "Nyomtató",
         "Mire jó?"
        ],
        [
         "tintasugaras",
         "fénykép, kevés oldal"
        ],
        [
         "lézer",
         "sok szöveg, gyorsan"
        ],
        [
         "3D",
         "tárgyak rétegről rétegre"
        ]
       ]
      },
      {
       "t": "tipp",
       "s": "A videókártyának saját processzora (GPU) és memóriája van. Játékhoz, 3D-hez és mesterséges intelligenciához kell, szövegszerkesztéshez fölösleges."
      }
     ],
     "gy": [
      {
       "f": "„A” gép: 4 mag, 8 GB RAM, 256 GB SSD. „B” gép: 4 mag, 4 GB RAM, 1 TB HDD. Melyiket ajánlod iskolába, azonos áron?",
       "m": [
        {
         "t": "p",
         "s": "Az „A”-t: az SSD és a több memória mindennap érezhetően gyorsabb. A kevés tárhely felhővel vagy külső lemezzel pótolható."
        }
       ]
      },
      {
       "f": "Számold ki egy 6,1 colos, 2532 × 1170-es telefon ppi értékét!",
       "m": [
        {
         "t": "p",
         "s": "√(2532² + 1170²) ≈ 2789; 2789 / 6,1 ≈ **457 ppi**."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Melyik ki- és bemeneti eszköz is?",
       "v": [
        "érintőképernyő",
        "egér",
        "hangszóró",
        "projektor"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mihez kell erős GPU?",
       "v": [
        "3D-s játékhoz",
        "gépeléshez",
        "e-mailhez",
        "zenehallgatáshoz"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent a nagyobb ppi?",
       "v": [
        "sűrűbb képpontok, élesebb kép",
        "nagyobb kijelző",
        "több szín",
        "hosszabb üzemidő"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "periféria",
       "m": "a számítógéphez kapcsolt be- vagy kiviteli eszköz"
      },
      {
       "f": "ppi",
       "m": "képpontok száma hüvelykenként"
      },
      {
       "f": "GPU",
       "m": "a grafikus számításokat végző processzor"
      }
     ]
    },
    {
     "id": "opercisrendszerteleptsli117-126",
     "cim": "Operációs rendszer, telepítés, licencek",
     "o": "117–126",
     "cel": [
      "biztonságosan telepítesz és távolítasz el programot",
      "megkülönbözteted a szoftverlicenceket"
     ],
     "b": [
      {
       "t": "p",
       "s": "A program, szoftver, alkalmazás, app lényegében ugyanazt jelenti. Telepíteni általában **rendszergazdai jog** kell, mert a rendszer fájljai is változnak."
      },
      {
       "t": "tab",
       "s": [
        [
         "Licenc",
         "Mit jelent?"
        ],
        [
         "nyílt forráskódú",
         "a kód megnézhető, módosítható (Linux, LibreOffice)"
        ],
        [
         "ingyenes (freeware)",
         "ingyen használható, a kód zárt"
        ],
        [
         "próbaverzió (shareware/trial)",
         "korlátozott ideig vagy tudással"
        ],
        [
         "kereskedelmi",
         "fizetős"
        ],
        [
         "előfizetéses",
         "havidíjas, folyamatosan frissül"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Ingyenes appért sokszor **reklámmal** vagy **adatokkal** fizetsz."
      },
      {
       "t": "h",
       "s": "Telepítés előtt"
      },
      {
       "t": "ol",
       "s": [
        "Hivatalos áruházból vagy a gyártó oldaláról töltsd le!",
        "Olvasd el az értékeléseket: hány van, és mit írnak?",
        "Nézd meg a kért engedélyeket!",
        "Telepítéskor válaszd az egyéni módot, és vedd ki a pipát a fölösleges extrák elől!"
       ]
      },
      {
       "t": "h",
       "s": "Karbantartás"
      },
      {
       "t": "p",
       "s": "Frissítés, vírusirtó, tűzfal, biztonsági mentés, és a nem használt programok eltávolítása (nem a mappa törlése, hanem a beállításokból!)."
      },
      {
       "t": "hiba",
       "s": "A „feltört” program nemcsak jogsértő: gyakran trójait hoz magával."
      }
     ],
     "gy": [
      {
       "f": "Egy zseblámpaapp kéri a névjegyzéket, a mikrofont és a helyzetedet. 4,8 csillag, 12 értékelés. Telepíted?",
       "m": [
        {
         "t": "p",
         "s": "Nem. A kért engedélyeknek semmi köze a működéshez, és 12 értékelés könnyen hamisítható. A telefon beépített zseblámpája elég."
        }
       ]
      },
      {
       "f": "Írj rövid, hasznos értékelést egy appról, amely nem tetszett!",
       "m": [
        {
         "t": "p",
         "s": "„A szókártya jó ötlet, de az 1.4-es verzióban a haladásom két nap után törlődött (Android 14). Ha ezt javítják, szívesen adok több csillagot.” Konkrét, udvarias, segít a fejlesztőnek."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi a nyílt forráskód lényege?",
       "v": [
        "a kód megnézhető és módosítható",
        "mindig fizetős",
        "nincs szerzője",
        "csak telefonon fut"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hogyan távolítasz el helyesen egy programot?",
       "v": [
        "a rendszer beállításaiból",
        "törlöm az ikont",
        "kidobom a mappáját",
        "kikapcsolom a gépet"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mire jó a tűzfal?",
       "v": [
        "szűri a hálózati forgalmat",
        "hűti a gépet",
        "tömöríti a fájlokat",
        "jelszót tárol"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "licenc",
       "m": "a szoftver felhasználásának feltételei"
      },
      {
       "f": "nyílt forráskód",
       "m": "nyilvános, módosítható programkód"
      },
      {
       "f": "tűzfal",
       "m": "a hálózati forgalmat szabályok szerint szűrő védelem"
      }
     ]
    }
   ]
  }
 ]
};
window.RACSOK = {
"eu": {"cim":"Az Európai Unió (eu.xlsx)","adat":[["Ország","Belépés","Terület ezer km2","Népesség millió fő","Népsűrűség","GDP mrd €","GDP / fő (€)","Sz.v.ét. év","Főváros"],
["Ausztria",1995,83.88246000000001,8.840521,null,385.7119,null,81.8,"Bécs","EU területe"],
["Belgium","alapító",30.528,11.433256,null,459.53159999999997,null,81.7,"Brüsszel","EU népessége"],
["Bulgária",2007,110.372,7.025037,null,56.0869,null,75,"Szófia","EU népsűrűsége"],
["Ciprus",2004,9.251,0.870067,null,21.1378,null,82.9,"Nicosia","Legnagyobb GDP"],
["Csehország",2004,78.87041,10.629928,null,207.57029999999997,null,79.1,"Prága","Melyik országé?"],
["Dánia",1973,42.921,5.793636,null,301.34090000000003,null,81,"Koppenhága","2004-ben léptek be"],
["Észtország",2004,45.227,1.321977,null,26.0359,null,78.5,"Tallinn","80 év feletti élettartam"],
["Finnország",1995,336.86601,5.515525,null,233.662,null,81.8,"Helsinki"],
["Franciaország","alapító",551.5,66.977107,null,2360.687,null,82.9,"Párizs"],
["Görögország",1981,131.957,10.731726,null,184.7136,null,81.9,"Athén"],
["Hollandia","alapító",41.543,17.231624,null,773.987,null,81.9,"Amszterdam"],
["Horvátország",2013,56.594,4.09087,null,51.625099999999996,null,78.2,"Zágráb"],
["Írország",1973,69.825,4.867309,null,324.0382,null,82.3,"Dublin"],
["Lengyelország",2004,312.679,37.97475,null,497.59009999999995,null,77.7,"Varsó"],
["Lettország",2004,64.573,1.927174,null,29.056099999999997,null,75.1,"Riga"],
["Litvánia",2004,65.286,2.801543,null,45.2644,null,76,"Vilnius"],
["Luxemburg","alapító",2.586,0.60795,null,60.0531,null,82.3,"Luxembourg"],
["Magyarország",2004,93.022,9.775564,null,133.78220000000002,null,76.2,"Budapest"],
["Málta",2004,0.315,0.48463,null,12.4028,null,82.5,"Valletta"],
["Németország","alapító",357.578,82.905782,null,3344.37,null,81,"Berlin"],
["Olaszország","alapító",302.073,60.42176,null,1766.1681999999998,null,83.4,"Róma"],
["Portugália",1986,92.226,10.283822,null,204.3048,null,81.5,"Lisszabon"],
["Románia",2007,238.391,19.466145,null,204.6405,null,75.3,"Bukarest"],
["Spanyolország",1986,505.97982,46.79654,null,1202.193,null,83.5,"Madrid"],
["Svédország",1995,438.574,10.175214,null,470.6731,null,82.6,"Stockholm"],
["Szlovákia",2004,49.035,5.446771,null,89.60589999999999,null,77.4,"Pozsony"],
["Szlovénia",2004,20.273,2.073894,null,45.7548,null,81.5,"Ljubljana"]],"valt":"A2:H28","fm":{"B":"e"},"f":[{"c":"E2","f":"Mennyi a népsűrűség (fő/km²)?","m":"=D2/C2*1000","s":"millió fő / ezer km², ezért szorozni kell 1000-rel","le":"E28"},{"c":"G2","f":"Mennyi az egy főre jutó GDP euróban?","m":"=F2/D2*1000","s":"milliárd / millió = ezer","le":"G28"},{"c":"K2","f":"Mennyi az EU területe (ezer km²)?","m":"=SZUM(C2:C28)","s":"SZUM"},{"c":"K3","f":"Mennyi az EU népessége (millió fő)?","m":"=SZUM(D2:D28)","s":"SZUM"},{"c":"K4","f":"Mennyi az EU népsűrűsége? (Nem az országok átlaga!)","m":"=K3/K2*1000","s":"összes népesség / összes terület · 1000"},{"c":"K5","f":"Mennyi a legnagyobb GDP?","m":"=MAX(F2:F28)","s":"MAX"},{"c":"K6","f":"Melyik országé?","m":"=INDEX(A2:A28;HOL.VAN(K5;F2:F28;0))","s":"INDEX(országok;HOL.VAN(mit;hol;0))"},{"c":"K7","f":"Hány ország lépett be 2004-ben?","m":"=DARABTELI(B2:B28;2004)","s":"DARABTELI(tartomány;2004)"},{"c":"K8","f":"Hány országban több 80 évnél a várható élettartam?","m":"=DARABTELI(H2:H28;\">80\")","s":"A feltétel: \">80\""}]},
"masodfok": {"cim":"Másodfokú egyenletek","adat":[["a","b","c","D","Hány megoldás?","x₁ (kisebb)","x₂ (nagyobb)"],
[1,-5,6],
[1,4,4],
[2,-3,-2],
[1,2,5],
[3,-10,3]],"valt":"A2:C6","f":[{"c":"D2","f":"Mennyi a diszkrimináns (b² − 4ac)?","m":"=B2^2-4*A2*C2","s":"A négyzet jele: ^2","le":"D6"},{"c":"E2","f":"Hány megoldás van: 0, 1 vagy 2?","m":"=HA(D2<0;0;HA(D2=0;1;2))","s":"Két egymásba ágyazott HA.","le":"E6"},{"c":"F2","f":"Mennyi a kisebb gyök? Ha nincs megoldás, írja ki: \"nincs\"!","m":"=HA(D2<0;\"nincs\";(-B2-GYÖK(D2))/(2*A2))","s":"A nevezőt is tedd zárójelbe: /(2*A2)","le":"F6"},{"c":"G2","f":"Mennyi a nagyobb gyök? Ha nincs megoldás: \"nincs\".","m":"=HA(D2<0;\"nincs\";(-B2+GYÖK(D2))/(2*A2))","s":"Csak az előjel más, mint az előzőben.","le":"G6"}]}
};
