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
      "ábrafeliratot, ábrajegyzéket és automatikus hivatkozást készítesz",
      "tudatosan építesz stílusrendszert, és tudod, melyik sablon hat a dokumentumodra"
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
      },
      {
       "t": "h",
       "s": "Honnan jön az új dokumentum kinézete?"
      },
      {
       "t": "p",
       "s": "Az üres dokumentum sem „üres”: a **Normál sablonból** (Normal.dotm) örökli a betűtípust, a margót és a stílusokat. Ha ezt módosítod, minden **ezután** létrehozott dokumentumod megváltozik, a régiek nem."
      },
      {
       "t": "tab",
       "s": [
        [
         "Fájltípus",
         "Mire való?"
        ],
        [
         ".docx",
         "kész vagy készülő dokumentum"
        ],
        [
         ".dotx",
         "sablon, makró nélkül"
        ],
        [
         ".dotm",
         "sablon, makróval"
        ],
        [
         ".odt, .ott",
         "a LibreOffice dokumentuma, illetve sablonja"
        ]
       ]
      },
      {
       "t": "p",
       "s": "**Arculat:** egy cég vagy iskola minden irata ugyanazt a logót, betűtípust és színvilágot használja. A sablon garantálja, hogy ezt ne kelljen mindenkinek fejből tudnia."
      },
      {
       "t": "h",
       "s": "Stílusrendszer: egyetlen helyen dől el"
      },
      {
       "t": "p",
       "s": "A címsorok és a törzsszöveg többnyire a **Normál** (alapértelmezett bekezdés) stílusra épülnek. Ha a Normál betűtípusát átírod, a ráépülők is követik, hacsak náluk külön meg nem adtad."
      },
      {
       "t": "ul",
       "s": [
        "**Karakterstílus** (például Kiemelés) csak a kijelölt szavakra hat, a **bekezdésstílus** az egész bekezdésre.",
        "Címsor után az Enter „következő bekezdés stílusa” szerint folytatja: a címsor után normál szöveg jön.",
        "**Navigációs ablak:** a címsorokból élő tartalomfa készül, húzással egész fejezetek mozgathatók."
       ]
      },
      {
       "t": "h",
       "s": "Szép szövegtükör"
      },
      {
       "t": "tab",
       "s": [
        [
         "Hiba",
         "Neve",
         "Megoldás"
        ],
        [
         "a bekezdés utolsó sora átkerül a lap tetejére",
         "fattyúsor",
         "bekezdés > fattyú- és árvasorok"
        ],
        [
         "az első sor egyedül marad a lap alján",
         "árvasor",
         "ugyanott"
        ],
        [
         "a cím a lap alján, a szövege a következőn",
         "elszakadt cím",
         "együtt a következővel"
        ],
        [
         "ritka szóközök sorkizárt szövegben",
         "„folyó”",
         "automatikus elválasztás"
        ]
       ]
      },
      {
       "t": "hiba",
       "s": "Ne Enterekkel told át a címet a következő oldalra! Az első módosításnál elcsúszik. Oldaltörés: Ctrl + Enter, vagy a stílusban „új oldalra”."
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
       ],
       "fo": [
        {
         "u": "11/szovegszerkesztes/ideg_alap.docx",
         "n": "ideg_alap.docx",
         "m": 1376922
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
      },
      {
       "f": "Az iskolád minden kérvényén szerepeljen a címer, a dátum és az aláírás helye. Mit készítesz, és hogyan osztod meg?",
       "m": [
        {
         "t": "p",
         "s": "Egy .dotx sablont: élőfejben a címer, a törzsben kitölthető mezők (név, osztály, dátumválasztó), a végén az aláírás helye tabulátorral igazítva. Közös mappába kerül, csak olvasási joggal, így senki sem írja felül."
        }
       ]
      },
      {
       "f": "Miért jobb a „Címsor 1” stílust módosítani, mint a 12 fejezetcímet egyenként átformázni?",
       "m": [
        {
         "t": "p",
         "s": "Egy művelet 12 helyett, biztosan egységes lesz, a később írt címek is ilyenek lesznek, és a tartalomjegyzék is működik."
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
      },
      {
       "t": "v",
       "k": "Mire hat, ha a Normal.dotm sablont módosítod?",
       "v": [
        "az ezután létrehozott dokumentumokra",
        "minden régi dokumentumra",
        "csak a nyitott fájlra",
        "semmire"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi a különbség a karakter- és a bekezdésstílus között?",
       "v": [
        "a karakterstílus csak a kijelölt szövegre hat",
        "a karakterstílus lassabb",
        "nincs különbség",
        "a bekezdésstílus csak címekhez jó"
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
      },
      {
       "f": "arculat",
       "m": "egy szervezet egységes megjelenése: logó, színek, betűk, elrendezés"
      },
      {
       "f": "fattyúsor",
       "m": "a bekezdés utolsó sora, amely egyedül kerül a következő oldal tetejére"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "11/szovegszerkesztes/ideg_alap.docx",
         "n": "ideg_alap.docx",
         "m": 1376922
        }
       ]
      }
     ]
    },
    {
     "id": "gyakorlatazidegsejtekdok10-15",
     "cim": "Gyakorlat: Az idegsejtek dokumentum",
     "o": "10–15",
     "cel": [
      "minta alapján végig megformázol egy hatoldalas dokumentumot",
      "ábrákat igazítasz, körbefuttatsz és feliratozol"
     ],
     "b": [
      {
       "t": "p",
       "s": "Ez a lecke a tankönyv nagy szövegszerkesztési feladatát bontja lépésekre. Nyisd meg az ideg_alap.docx fájlt, és mentsd más néven! A képek a Szövegszerkesztés mappában vannak."
      },
      {
       "t": "h",
       "s": "1. Előbb takaríts!"
      },
      {
       "t": "p",
       "s": "A nyers szövegben kapcsos zárójelben utasítások állnak, például hogy hová melyik kép kerül. Előbb hajtsd végre őket, aztán töröld a jelöléseket. A végén keresd meg a `{` jelet (Ctrl + F): ha nincs találat, kész vagy."
      },
      {
       "t": "p",
       "s": "Dupla szóközök: Ctrl + H, keresendő két szóköz, csere egyre, addig ismételve, amíg nulla csere nem lesz."
      },
      {
       "t": "h",
       "s": "2. Stílusok"
      },
      {
       "t": "tab",
       "s": [
        [
         "Stílus",
         "Beállítás"
        ],
        [
         "Normál",
         "talpas betű, 12 pt, sorkizárt"
        ],
        [
         "Cím",
         "26 pt"
        ],
        [
         "Címsor 1",
         "16 pt"
        ],
        [
         "Címsor 2",
         "14 pt"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Kizárólag a stílust módosítsd, sose a bekezdést!"
      },
      {
       "t": "h",
       "s": "3. Élőfej és oldalszám"
      },
      {
       "t": "ul",
       "s": [
        "Az első oldalon nincs élőfej: „Első oldal eltérő”.",
        "A 2. oldaltól „Az idegsejtek” áll, páros oldalon balra, páratlanon jobbra, alatta vékony vonal.",
        "Miért váltakozik? Kétoldalas nyomtatásnál így mindig a lap **külső** szélére esik, lapozás közben ott a legkönnyebb észrevenni."
       ]
      },
      {
       "t": "h",
       "s": "4. Képek"
      },
      {
       "t": "tab",
       "s": [
        [
         "Elrendezés",
         "Mikor?"
        ],
        [
         "szöveggel egy sorban",
         "a kép külön sorban áll, középen"
        ],
        [
         "négyzetes körbefuttatás",
         "kicsi kép, a szöveg mellette fut"
        ],
        [
         "szöveg mögött, előtt",
         "háttér, díszítés"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Két kép egymás mellé: szegély nélküli, kétoszlopos **táblázatba** teszed őket, a képaláírásokat a második sorba. Így egyik sem csúszik el."
      },
      {
       "t": "p",
       "s": "Méretezésnél az **oldalarány** maradjon rögzítve, különben az elefántból tacskó lesz."
      },
      {
       "t": "h",
       "s": "5. Kiemelt dobozok"
      },
      {
       "t": "p",
       "s": "A „Válaszolj a kérdésre!” típusú részek szürke hátterű bekezdések: ez **mintázat és szegély**, nem kép és nem szövegdoboz. A keretes, lekerekített rész viszont alakzat vagy szövegdoboz."
      },
      {
       "t": "h",
       "s": "6. Tartalomjegyzék a végén"
      },
      {
       "t": "p",
       "s": "Csak Címsor 1 és 2 szerepeljen benne: Hivatkozás > Tartalomjegyzék > szintek száma 2. Utána minden változtatásnál F9 vagy „Mezőfrissítés”."
      },
      {
       "t": "hiba",
       "s": "A „Hiba! A könyvjelző nem létezik” azt jelenti: a tartalomjegyzék vagy hivatkozás olyan címre mutat, amelyet töröltél. Frissíts!"
      }
     ],
     "gy": [
      {
       "f": "Készíts ellenőrző listát, amellyel a beadás előtt átnézed a dokumentumot! Legalább 8 pont legyen.",
       "m": [
        {
         "t": "p",
         "s": "1) Nincs `{` jel és dupla szóköz. 2) Minden cím stílussal készült (Navigációs ablak). 3) Egységes betűtípus és -méret. 4) Az élőfej az 1. oldalon hiányzik, utána jó oldalon áll. 5) Minden képnek van számozott aláírása. 6) Nem torz egyik kép sem. 7) Nincs cím a lap alján. 8) A tartalomjegyzék friss, csak két szintet mutat. 9) Helyesírás-ellenőrzés lefutott. 10) Nyomtatási kép átnézve."
        }
       ]
      },
      {
       "f": "Az Na+ ionoknál a plusz jel felső indexbe kell. A szövegben 40 helyen szerepel. Hogyan javítod gyorsan?",
       "m": [
        {
         "t": "p",
         "s": "Csere párbeszédablak: keresendő `Na+`, csere erre: ugyanez, de itt a + jelnek külön nem adhatsz formátumot. Trükk: egy helyen kézzel elkészíted a helyes alakot, a vágólapra másolod, és a „Csere erre” mezőbe `^c` kerül: ez a **vágólap tartalmát** szúrja be, formázással együtt."
        }
       ]
      },
      {
       "f": "Miért nem jó, ha a képaláírást szövegdobozba, kézzel írod?",
       "m": [
        {
         "t": "p",
         "s": "Nem számozódik át, ha elé új kép kerül, nem készül belőle ábrajegyzék, nem lehet rá kereszthivatkozni, és elválhat a képtől."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Kétoldalas nyomtatásnál miért kerül a páros oldal élőfeje balra?",
       "v": [
        "mert ott van a lap külső széle",
        "mert a szöveg balra zárt",
        "mert úgy kevesebb tinta kell",
        "véletlen"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hogyan teszel stabilan egymás mellé két képet aláírással?",
       "v": [
        "szegély nélküli táblázatba",
        "szóközökkel",
        "sok tabulátorral",
        "a szöveg mögé"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent a `^c` a Csere mezőben?",
       "v": [
        "a vágólap tartalmát, formázással",
        "a c betűt",
        "új sort",
        "bármely karaktert"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Hány szintet mutasson a tartalomjegyzék, ha csak Címsor 1 és Címsor 2 kell bele?",
       "v": [
        "2",
        "kettő"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "képaláírás",
       "m": "a kép alatti, automatikusan számozott felirat"
      },
      {
       "f": "körbefuttatás",
       "m": "annak beállítása, hogyan helyezkedjen el a szöveg a kép körül"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "11/szovegszerkesztes/ideg_alap.docx",
         "n": "ideg_alap.docx",
         "m": 1376922
        },
        {
         "u": "11/szovegszerkesztes/nyers.txt",
         "n": "nyers.txt",
         "m": 6528
        }
       ]
      },
      {
       "c": "Képek a dokumentumhoz",
       "z": null,
       "l": [
        {
         "u": "11/szovegszerkesztes/2_11_16_fajdalomerzekeles_shutterstock_310968659.png",
         "n": "2_11_16_fajdalomerzekeles_shutterstock_310968659.png",
         "m": 259744
        },
        {
         "u": "11/szovegszerkesztes/2_8_0_denrites_sejtek_shutterstock_762415555.jpg",
         "n": "2_8_0_denrites_sejtek_shutterstock_762415555.jpg",
         "m": 2691094
        },
        {
         "u": "11/szovegszerkesztes/2_8_10_ioncsatornak_shutterstock_480412786.png",
         "n": "2_8_10_ioncsatornak_shutterstock_480412786.png",
         "m": 230445
        },
        {
         "u": "11/szovegszerkesztes/2_8_1_idegsejt_felepites_shutterstock_646187581.png",
         "n": "2_8_1_idegsejt_felepites_shutterstock_646187581.png",
         "m": 162465
        },
        {
         "u": "11/szovegszerkesztes/2_8_2_idegsejttipusok_shutterstock_1736824475.png",
         "n": "2_8_2_idegsejttipusok_shutterstock_1736824475.png",
         "m": 109359
        },
        {
         "u": "11/szovegszerkesztes/2_8_6_jelfeldolgozas_shutterstock_1111851413.png",
         "n": "2_8_6_jelfeldolgozas_shutterstock_1111851413.png",
         "m": 245055
        },
        {
         "u": "11/szovegszerkesztes/2_8_K_Ed_Sheeran_shutterstock_252887521_yakub88.jpg",
         "n": "2_8_K_Ed_Sheeran_shutterstock_252887521_yakub88.jpg",
         "m": 8158390
        },
        {
         "u": "11/szovegszerkesztes/2_8_K_elefant_ember_shutterstock_685844026.jpg",
         "n": "2_8_K_elefant_ember_shutterstock_685844026.jpg",
         "m": 2566764
        },
        {
         "u": "11/szovegszerkesztes/3.png",
         "n": "3.png",
         "m": 127626
        },
        {
         "u": "11/szovegszerkesztes/7.png",
         "n": "7.png",
         "m": 266645
        },
        {
         "u": "11/szovegszerkesztes/8.png",
         "n": "8.png",
         "m": 288702
        },
        {
         "u": "11/szovegszerkesztes/Idegvegzodesek_tipusai.png",
         "n": "Idegvegzodesek_tipusai.png",
         "m": 98448
        },
        {
         "u": "11/szovegszerkesztes/Ingerulet_tovabbitas.png",
         "n": "Ingerulet_tovabbitas.png",
         "m": 81777
        }
       ]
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
      "online, csapatban szerkesztesz",
      "szakszerűen lektorálsz, és kezeled a közös szerkesztés ütközéseit"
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
      },
      {
       "t": "h",
       "s": "Mit figyel a korrektor?"
      },
      {
       "t": "ol",
       "s": [
        "**Tartalom:** igaz-e, teljes-e, logikus-e a sorrend?",
        "**Nyelv:** helyesírás, szóismétlés, túl hosszú mondat.",
        "**Tipográfia:** egységes címek, jó kötőjel és gondolatjel, nem maradt-e felső index nélkül a Na⁺.",
        "**Hivatkozások:** megvan-e minden ábra, jó-e a számuk?"
       ]
      },
      {
       "t": "p",
       "s": "Egy menetben egyfélét nézz! Aki egyszerre figyel mindent, sok mindent elnéz."
      },
      {
       "t": "h",
       "s": "Hogyan látszik a változás?"
      },
      {
       "t": "p",
       "s": "A törölt szöveg áthúzva, a beszúrt aláhúzva, színesen jelenik meg, minden korrektornak más a színe. A formázás változását a margón írja ki. Az **Elfogadás** véglegesíti, az **Elvetés** visszaállítja az eredetit. Több korrektornál szűrhetsz: csak az egyik ember javításait mutasd."
      },
      {
       "t": "h",
       "s": "Együtt, egyszerre: kollaboráció"
      },
      {
       "t": "tab",
       "s": [
        [
         "Fogalom",
         "Jelentése"
        ],
        [
         "kooperáció",
         "felosztjátok: mindenki megírja a maga részét, a végén összerakjátok"
        ],
        [
         "kollaboráció",
         "közösen, egymás munkájára építve dolgoztok ugyanazon"
        ],
        [
         "konkurencia (ütközés)",
         "ketten egyszerre módosítják ugyanazt"
        ],
        [
         "verziókövetés",
         "a rendszer minden mentett állapotot megőriz, visszatérhetsz rá"
        ]
       ]
      },
      {
       "t": "p",
       "s": "**Verzióelőzmények:** Google Dokumentumokban Fájl > Verzióelőzmények, a Microsoft 365-ben Fájl > Információ. Megnézheted, ki mit írt, és visszaállíthatsz egy régit."
      },
      {
       "t": "hiba",
       "s": "Ha a hálózat kimarad, és mindketten offline írtok tovább ugyanabba a bekezdésbe, két változat jön létre. Offline csak a saját részedet szerkeszd!"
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
       ],
       "fo": [
        {
         "u": "11/szovegszerkesztes/erzekeles_ver1.docx",
         "n": "erzekeles_ver1.docx",
         "m": 122505
        },
        {
         "u": "11/szovegszerkesztes/erzekeles_ver2.docx",
         "n": "erzekeles_ver2.docx",
         "m": 121282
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
      },
      {
       "f": "Az ideg_2pelda_forras.docx fájlt két korrektor nézte át. Milyen sorrendben dolgozod fel?",
       "m": [
        {
         "t": "p",
         "s": "Átnézem az összes módosítást (Minden korrektúra nézet). Korrektoronként szűrve egyenként döntök. Ahol ütköznek, a tartalmi érv dönt, nem az, ki volt az utolsó. A hiányzó stílust (Nyugalmi potenciál: Címsor 3) pótlom, a tartalomjegyzéket frissítem, a követést kikapcsolom, a megjegyzéseket törlöm."
        }
       ],
       "fo": [
        {
         "u": "11/szovegszerkesztes/ideg_2pelda_forras.docx",
         "n": "ideg_2pelda_forras.docx",
         "m": 1157439
        }
       ]
      },
      {
       "f": "Négyen készítetek anyagismereti kártyákat. Hogyan lesz egységes a végeredmény?",
       "m": [
        {
         "t": "p",
         "s": "Közös **kartyasablon.dotx** készül rögzített helyű képpel, címmel és adatokkal. Mindenki ebből indul, a kész kártyák közös mappába kerülnek egyező fájlnévmintával (`kartya_rez.docx`), majd körben átnézitek egymásét: A a B-ét, B a C-ét."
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
      },
      {
       "t": "v",
       "k": "Közösen, egymás mondataira építve írtok egy szöveget. Mi ez?",
       "v": [
        "kollaboráció",
        "kooperáció",
        "konkurencia",
        "korrektúra"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mire jó a verziókövetés?",
       "v": [
        "visszatérhetsz egy korábbi állapothoz",
        "gyorsítja a gépelést",
        "titkosít",
        "ellenőrzi a helyesírást"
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
      },
      {
       "f": "verziókövetés",
       "m": "a dokumentum korábbi állapotainak automatikus megőrzése"
      },
      {
       "f": "konkurencia",
       "m": "ütközés, amikor többen egyszerre módosítják ugyanazt"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "11/szovegszerkesztes/ideg_2pelda_forras.docx",
         "n": "ideg_2pelda_forras.docx",
         "m": 1157439
        },
        {
         "u": "11/szovegszerkesztes/erzekeles_ver1.docx",
         "n": "erzekeles_ver1.docx",
         "m": 122505
        },
        {
         "u": "11/szovegszerkesztes/erzekeles_ver2.docx",
         "n": "erzekeles_ver2.docx",
         "m": 121282
        }
       ]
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
      "szöveget tisztítasz és darabolsz",
      "tudod, hogyan tárolja a gép a dátumot és az időt, és vegyes hivatkozást írsz"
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
       "s": "Mi van a cellában, és mit mutat?"
      },
      {
       "t": "p",
       "s": "Alapból a **szám jobbra**, a **szöveg balra**, a logikai érték és a hiba középre igazodik. Ha egy „szám” balra áll, gyanakodj: szövegként tárolódik!"
      },
      {
       "t": "tab",
       "s": [
        [
         "Beírt érték",
         "Formátum",
         "Ezt látod"
        ],
        [
         "30,25",
         "dátum és idő",
         "1900.01.30. 6:00"
        ],
        [
         "0,5",
         "idő",
         "12:00"
        ],
        [
         "0,125",
         "százalék",
         "12,5%"
        ],
        [
         "1250",
         "könyvelési",
         "1 250 Ft, a Ft egymás alatt"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A dátum egész szám: hány nap telt el 1899. december 31. óta. Az idő a nap törtrésze: 0,25 nap = 6 óra."
      },
      {
       "t": "h",
       "s": "Számformátumkód"
      },
      {
       "t": "tab",
       "s": [
        [
         "Jel",
         "Jelentése",
         "Példa: 5 és 1234,5"
        ],
        [
         "`0`",
         "számjegy, akkor is kiírja, ha nulla",
         "`000` → 005"
        ],
        [
         "`#`",
         "számjegy, a fölösleges nullát elhagyja",
         "`# ##0,0` → 1 234,5"
        ],
        [
         "`\"szöveg\"`",
         "szó szerint",
         "`0\" fő\"` → 5 fő"
        ],
        [
         "`nnnn`",
         "a nap teljes neve",
         "hétfő"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Telefonszám: `00-00-000-0000`."
      },
      {
       "t": "h",
       "s": "Dátum és idő összerakása, szétszedése"
      },
      {
       "t": "tab",
       "s": [
        [
         "Összerak",
         "Szétszed"
        ],
        [
         "`=DÁTUM(2026;12;24)`",
         "`=ÉV(A2)`, `=HÓNAP(A2)`, `=NAP(A2)`"
        ],
        [
         "`=IDŐ(8;45;0)`",
         "`=ÓRA(A2)`, `=PERCEK(A2)`, `=MPERC(A2)`"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A hét napja másképp: `=HÉT.NAPJA(A2;2)` 1-től 7-ig számoz, a 2-es típusnál a hétfő az 1. Egy hétsoros segédtáblából az FKERES adja hozzá a nevet."
      },
      {
       "t": "h",
       "s": "Vegyes hivatkozás"
      },
      {
       "t": "p",
       "s": "A `$` külön rögzíti az oszlopot és a sort: `$B2` oszlopa, `B$2` sora áll. Négyzetgyöktáblázat, ahol a sor a tízes, az oszlop az egyes:"
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "=GYÖK($A2*10+B$1)"
      },
      {
       "t": "p",
       "s": "Egyetlen képlet, amely jobbra és lefelé is másolható."
      },
      {
       "t": "h",
       "s": "Importálás tisztán"
      },
      {
       "t": "ol",
       "s": [
        "Adatok > Szövegből/CSV-ből: **kódolás** (UTF-8), **elválasztó** (tabulátor, pontosvessző), oszloponként **típus**.",
        "A webről másolt számban gyakran **nem törhető szóköz** van. A KIMETSZ ezt nem szedi le! Csere: `=ÉRTÉK(HELYETTE(A2;KARAKTER(160);\"\"))`.",
        "**Webes lekérdezés:** az oldal táblázatát frissíthetően kötöd be, például az MNB árfolyamait. Nyitáskor vagy kérésre új adat jön."
       ]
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
      },
      {
       "f": "Írj képletet: ha a jelentkezők (B2) száma eléri a férőhelyet (C2), írja ki, hogy BETELT, különben a szabad helyek számát!",
       "m": [
        {
         "t": "p",
         "s": "`=HA(B2>=C2;\"BETELT\";C2-B2)`"
        }
       ]
      },
      {
       "f": "Készíts táborkódot: a helyszín kisbetűvel, kötőjel, a kezdés hónapja két jeggyel, például „szeged-07”!",
       "m": [
        {
         "t": "p",
         "s": "Helyszín: B2, kezdés: E2. `=KISBETŰ(KIMETSZ(B2))&\"-\"&SZÖVEG(HÓNAP(E2);\"00\")`"
        }
       ]
      },
      {
       "f": "Miért ad `#ÉRTÉK!` hibát az `=A2*2`, ha az A2-ben „1 250” látszik?",
       "m": [
        {
         "t": "p",
         "s": "Mert az A2 szöveg: a szóköz valószínűleg nem törhető szóköz, vagy a szám szövegként jött az importtal. Balra is igazodik. Megoldás a HELYETTE és az ÉRTÉK függvény."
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
      },
      {
       "t": "be",
       "k": "Hány óra van, ha a cella értéke 0,75, idő formátumban?",
       "v": [
        "18",
        "18:00",
        "18 óra"
       ],
       "m": "0,75 · 24 = 18."
      },
      {
       "t": "v",
       "k": "Melyik hivatkozás tartja mozdulatlanul az oszlopot, de engedi a sort?",
       "v": [
        "$B2",
        "B$2",
        "$B$2",
        "B2"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért marad szóköz a webről másolt számban KIMETSZ után is?",
       "v": [
        "mert nem törhető szóköz",
        "mert számformátum",
        "mert hibás a függvény",
        "mert üres a cella"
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
      },
      {
       "f": "vegyes hivatkozás",
       "m": "csak az oszlopot vagy csak a sort rögzítő cellahivatkozás"
      },
      {
       "f": "nem törhető szóköz",
       "m": "szóköznek látszó, külön kódú karakter, amelynél a sor nem törik"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "11/tablazatkezeles/taborok.txt",
         "n": "taborok.txt",
         "m": 1391
        }
       ]
      },
      {
       "c": "Kész megoldás: előbb próbáld meg egyedül!",
       "z": null,
       "l": [
        {
         "u": "11/tablazatkezeles/megoldas/Táborok_megoldás.xlsx",
         "n": "Táborok_megoldás.xlsx",
         "m": 13196
        }
       ]
      }
     ]
    },
    {
     "id": "gyakorlattmogatsparkolsk25-28",
     "cim": "Gyakorlat: támogatás, parkolás, kedvezmény",
     "o": "25–28",
     "cel": [
      "arányosan osztasz el egy összeget, és ésszerűen kerekítesz",
      "megkezdett órával számolsz díjat",
      "hibátlan képletet írsz üres celláknál is"
     ],
     "b": [
      {
       "t": "h",
       "s": "Arányos elosztás"
      },
      {
       "t": "p",
       "s": "5 millió Ft-ot a létszám arányában osztunk szét, ezer forintra kerekítve."
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "=KEREKÍTÉS(B2/SZUM($B$2:$B$7)*$G$1;-3)"
      },
      {
       "t": "p",
       "s": "A `-3` azt jelenti: a tizedesvesszőtől **balra** három hely, tehát ezres. A saját létszámot osztom az összes létszámmal: ez az arány."
      },
      {
       "t": "hiba",
       "s": "A kerekített részek összege nem mindig adja ki pontosan a keretet! Mindig számold ki az eltérést, és döntsd el, ki kapja a maradékot."
      },
      {
       "t": "h",
       "s": "Megkezdett óra"
      },
      {
       "t": "p",
       "s": "A parkoló minden **megkezdett** óráért 450 Ft-ot kér. 61 perc az már 2 óra. Ezért felfelé kerekítünk:"
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "percek: =KEREKÍTÉS((C2-B2)*24*60;0)\nórák:   =KEREK.FEL(D2/60;0)"
      },
      {
       "t": "tipp",
       "s": "Miért kell a percnél kerekíteni? Az idő törtként tárolódik, és a 11:00 − 10:00 lehet egy hajszállal több, mint 1/24. A KEREK.FEL ebből 2 órát csinálna!"
      },
      {
       "t": "p",
       "s": "Ha a parkolás átnyúlik éjfélen, a különbség negatív. Ilyenkor `C2-B2+(C2<B2)`: az igaz érték 1-nek számít, vagyis hozzáad egy napot."
      },
      {
       "t": "h",
       "s": "Kedvezmény születésnapra"
      },
      {
       "t": "p",
       "s": "A bolt annyi százalékot ad, ahányadik hónapban születtél, de csak ha a vásárlás összege nagyobb, mint a születési éved. Aki nem adta meg a dátumát, nem kap semmit, de a táblázat **ne** írjon hibát. Bontsd részekre: év, hónap, feltétel, eredmény."
      },
      {
       "t": "h",
       "s": "Gyakorlótáblázat"
      },
      {
       "t": "racs",
       "s": "tamogatas"
      },
      {
       "t": "racs",
       "s": "parkolas"
      },
      {
       "t": "racs",
       "s": "kedvezmeny"
      }
     ],
     "gy": [
      {
       "f": "Hárman parkoltak: 8:00–9:00, 8:00–9:01 és 10:15–13:05. Mennyit fizetnek 450 Ft-os órádíjjal?",
       "m": [
        {
         "t": "p",
         "s": "60 perc = 1 óra: **450 Ft**. 61 perc = 2 megkezdett óra: **900 Ft**. 170 perc = 3 megkezdett óra: **1350 Ft**."
        }
       ]
      },
      {
       "f": "Hol a hiba: `=KEREKÍTÉS(B2/SZUM(B2:B7)*G1;-3)` lemásolva rossz eredményt ad.",
       "m": [
        {
         "t": "p",
         "s": "A SZUM tartománya és a keret cellája is lecsúszik. Rögzíteni kell: `$B$2:$B$7` és `$G$1`."
        }
       ]
      },
      {
       "f": "Írj programot a parkolási díjra! Kérd be a perceket, és írd ki a díjat (450 Ft minden megkezdett óra).",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "perc = int(input('Hány percet parkoltál? '))\nóra = perc // 60\nif perc % 60 > 0:\n    óra += 1\nprint(óra * 450, 'Ft')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "60"
          ],
          "ki": [
           450
          ]
         },
         {
          "be": [
           "61"
          ],
          "ki": [
           900
          ]
         },
         {
          "be": [
           "170"
          ],
          "ki": [
           1350
          ]
         },
         {
          "be": [
           "1"
          ],
          "ki": [
           450
          ]
         }
        ],
        "n": "Csak a díjat írd ki!"
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mit ad a KEREKÍTÉS(12345;-3)?",
       "v": [
        "12000",
        "12345",
        "12,345",
        "13000"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "121 perc hány megkezdett óra?",
       "v": [
        "3",
        "2",
        "2,02",
        "1"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mennyi egy 4 fős csoport része a 100 000 Ft-ból, ha összesen 20-an vannak?",
       "v": [
        "20000",
        "20 000",
        "20 000 Ft"
       ],
       "m": "4 / 20 · 100 000."
      },
      {
       "t": "v",
       "k": "Mi a teendő, ha a kerekített részek összege nem egyezik a kerettel?",
       "v": [
        "kiszámolom az eltérést, és döntök a maradékról",
        "semmi, mindig egyezik",
        "eltörlöm a kerekítést",
        "hibás a képlet"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "arányos elosztás",
       "m": "a rész úgy viszonyul az egészhez, mint a saját mennyiség az összeshez"
      },
      {
       "f": "KEREK.FEL",
       "m": "mindig felfelé kerekítő függvény"
      }
     ],
     "fo": [
      {
       "c": "Kész megoldás: előbb próbáld meg egyedül!",
       "z": null,
       "l": [
        {
         "u": "11/tablazatkezeles/megoldas/Vásárlási kedvezmény_megoldás.xlsx",
         "n": "Vásárlási kedvezmény_megoldás.xlsx",
         "m": 10686
        }
       ]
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
      "szögfüggvényeket használsz",
      "kombinált diagramot készítesz, hibakereső képletet és célértékkeresést használsz"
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
       "s": "Melyik diagram mit mutat jól?"
      },
      {
       "t": "tab",
       "s": [
        [
         "Cél",
         "Diagram"
        ],
        [
         "egész részei, kevés szelet",
         "kör"
        ],
        [
         "néhány kategória összehasonlítása",
         "oszlop, sáv"
        ],
        [
         "változás sok időpontban",
         "vonal"
        ],
        [
         "összefüggés két mennyiség között",
         "pont (XY)"
        ],
        [
         "férfiak és nők koronként",
         "korfa: két, háttal álló sáv"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A **korfánál** az egyik nem adatait negatív számként adod meg, hogy balra nyúljon, a tengely formátuma pedig `0;0`, így nem látszik a mínuszjel."
      },
      {
       "t": "p",
       "s": "**Kombinált diagram:** két eltérő nagyságrend (teljesítmény wattban és idő másodpercben) egy ábrán. Az egyik sorozat oszlop, a másik vonal, **másodlagos tengellyel**."
      },
      {
       "t": "hiba",
       "s": "Pontdiagram kell, ha a vízszintes adat **szám**! A vonaldiagram egyenlő távolságra teszi az 1, 2, 10 értékeket is."
      },
      {
       "t": "h",
       "s": "Titius–Bode-szabály"
      },
      {
       "t": "p",
       "s": "A bolygók naptávolsága csillagászati egységben jól közelíthető: r = 0,4 + 0,3 · 2ⁿ, ahol n = 0 a Vénusz, 1 a Föld, 2 a Mars, 3 a kisbolygóövezet, 4 a Jupiter, 5 a Szaturnusz, 6 az Uránusz. A Merkúrnál a második tag elmarad: 0,4. A Neptunusznál a szabály **megbukik**: 38,8 jönne ki 30 helyett. Egy szabály attól még nem törvény, hogy sokszor beválik."
      },
      {
       "t": "h",
       "s": "Keresés korszerűen"
      },
      {
       "t": "tab",
       "s": [
        [
         "Függvény",
         "Mit tud?"
        ],
        [
         "`=FKERES(mit;tábla;oszlop;0)`",
         "csak jobbra keres"
        ],
        [
         "`=INDEX(mit_ad;HOL.VAN(mit;hol;0))`",
         "bármerre"
        ],
        [
         "`=XKERES(mit;hol;mit_ad;\"nincs\")`",
         "bármerre, hiányzó értékre szöveggel (Excel 2021-től)"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Még több a háromszögben"
      },
      {
       "t": "tab",
       "s": [
        [
         "Függvény",
         "Mire jó?"
        ],
        [
         "`HATVÁNY(a;b)`",
         "ugyanaz, mint `a^b`"
        ],
        [
         "`GYÖK(x)`",
         "négyzetgyök; köbgyök: `x^(1/3)`"
        ],
        [
         "`LOG10(x)`, `LOG(x;alap)`",
         "logaritmus"
        ],
        [
         "`ARCSIN`, `ARCCOS`, `ARCTAN`",
         "arányból szög, radiánban"
        ],
        [
         "`FOK`, `RADIÁN`",
         "átváltás"
        ]
       ]
      },
      {
       "t": "p",
       "s": "**Befogótétel:** a² = c · p, **magasságtétel:** m² = p · q, ahol p és q az átfogó két darabja."
      },
      {
       "t": "p",
       "s": "**Célértékkeresés:** mekkora szögnél lesz a befogó pontosan 4, ha az átfogó 6? Célcella a befogó képlete, célérték 4, módosuló cella a szög. Eredmény: ≈ 41,81°."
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
      },
      {
       "t": "racs",
       "s": "titius"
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
       ],
       "fo": [
        {
         "u": "11/tablazatkezeles/lepcsofutas.xlsx",
         "n": "lepcsofutas.xlsx",
         "m": 11570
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
       ],
       "fo": [
        {
         "u": "11/tablazatkezeles/lepcsofutas.xlsx",
         "n": "lepcsofutas.xlsx",
         "m": 11570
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
      },
      {
       "f": "Mekkora a derékszögű háromszög magassága, ha az átfogót 4 és 9 hosszú részre osztja?",
       "m": [
        {
         "t": "p",
         "s": "m = √(4 · 9) = **6**. Képlettel: `=GYÖK(A2*B2)`."
        }
       ]
      },
      {
       "f": "Egy 70 kg-os futó 30 s alatt ér fel 14,82 m magasra. Mennyi a teljesítménye wattban és lóerőben (746 W)?",
       "m": [
        {
         "t": "p",
         "s": "70 · 9,81 · 14,82 / 30 ≈ **339 W** ≈ **0,45 LE**."
        }
       ]
      },
      {
       "f": "Ellenőrizd programmal a Titius–Bode-szabályt n = 0-tól 6-ig, egy tizedesre!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "for n in range(7):\n    print(n, round(0.4 + 0.3 * 2**n, 1))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           0,
           0.7,
           1,
           1.0,
           2,
           1.6,
           3,
           2.8,
           4,
           5.2,
           5,
           10.0,
           6,
           19.6
          ],
          "sor": 1
         }
        ],
        "n": "Soronként n és a távolság."
       }
      },
      {
       "f": "A diagram.xlsx Korfa lapjából készíts korfát! Mi a trükk, hogy a két nem sávja két irányba nézzen?",
       "m": [
        {
         "t": "p",
         "s": "A lapon sok népszámlálás adata van, előbb válassz egy évet! Halmozott sávdiagram kell, az egyik nem adatai negatív előjellel (segédoszlopban, `=-` és az eredeti cella). A tengely számformátuma `0;0`, így nem látszik mínuszjel, a sávok közötti térköz pedig 0–10%."
        }
       ],
       "fo": [
        {
         "u": "11/tablazatkezeles/diagram.xlsx",
         "n": "diagram.xlsx",
         "m": 123468
        }
       ]
      },
      {
       "f": "A haromszog.xlsx fájlban két befogóból számold ki az átfogót és a szögeket! Milyen függvények kellenek?",
       "m": [
        {
         "t": "p",
         "s": "Átfogó: `=GYÖK(A2^2+B2^2)`. Szög: `=FOK(ARCTAN(A2/B2))`, a másik hegyesszög 90° mínusz ez az érték. Az a = 5, b = 12 sorban: c = **13**, a szögek 22,62° és 67,38°. A FOK nélkül radiánban kapnád a szöget."
        }
       ],
       "fo": [
        {
         "u": "11/tablazatkezeles/haromszog.xlsx",
         "n": "haromszog.xlsx",
         "m": 18231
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
      },
      {
       "t": "v",
       "k": "Wattot és másodpercet akarsz egy diagramon. Mi segít?",
       "v": [
        "másodlagos tengely",
        "kördiagram",
        "3D hatás",
        "nagyobb betű"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért adjuk meg a korfa egyik oldalát negatív számmal?",
       "v": [
        "hogy a sáv a másik irányba nyúljon",
        "mert kevesebben vannak",
        "hibajelzés",
        "hogy a program kerekítsen"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Hány csillagászati egység a Mars a Titius–Bode-szabály szerint (n = 2)?",
       "v": [
        "1,6",
        "1.6"
       ],
       "m": "0,4 + 0,3 · 4."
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
      },
      {
       "f": "másodlagos tengely",
       "m": "a diagram jobb oldalán lévő, külön beosztású függőleges tengely"
      },
      {
       "f": "célértékkeresés",
       "m": "a program megkeresi, milyen bemenetnél lesz a képlet a kívánt érték"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "11/tablazatkezeles/diagram.xlsx",
         "n": "diagram.xlsx",
         "m": 123468
        },
        {
         "u": "11/tablazatkezeles/lepcsofutas.xlsx",
         "n": "lepcsofutas.xlsx",
         "m": 11570
        },
        {
         "u": "11/tablazatkezeles/haromszog.xlsx",
         "n": "haromszog.xlsx",
         "m": 18231
        }
       ]
      },
      {
       "c": "Kész megoldás: előbb próbáld meg egyedül!",
       "z": null,
       "l": [
        {
         "u": "11/tablazatkezeles/megoldas/Lakásállomány_megoldás.xlsx",
         "n": "Lakásállomány_megoldás.xlsx",
         "m": 20646
        },
        {
         "u": "11/tablazatkezeles/megoldas/Árfolyam_megoldás.xlsx",
         "n": "Árfolyam_megoldás.xlsx",
         "m": 26569
        },
        {
         "u": "11/tablazatkezeles/megoldas/Lépcsőfutás_megoldás.xlsx",
         "n": "Lépcsőfutás_megoldás.xlsx",
         "m": 13466
        },
        {
         "u": "11/tablazatkezeles/megoldas/Háromszög_megoldás.xlsx",
         "n": "Háromszög_megoldás.xlsx",
         "m": 21463
        }
       ]
      }
     ]
    },
    {
     "id": "pnzgyekkamathitelmegtaka36-37",
     "cim": "Pénzügyek: kamat, hitel, megtakarítás",
     "o": "36–37",
     "cel": [
      "kiszámolod a kamatos kamatot",
      "RÉSZLET és JBÉ függvényt használsz",
      "felismered, melyik pénzügyi függvény kell, és kiszámolod a rejtett kamatot"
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
       "s": "Öt függvény, öt kérdés"
      },
      {
       "t": "tab",
       "s": [
        [
         "Kérdés",
         "Függvény"
        ],
        [
         "Mennyi a részlet?",
         "`RÉSZLET(kamat;darab;jelenérték)`"
        ],
        [
         "Mennyi lesz a végén?",
         "`JBÉ(kamat;darab;részlet;induló)`"
        ],
        [
         "Mennyi hitelt bírok el?",
         "`MÉ(kamat;darab;részlet)`"
        ],
        [
         "Hány hónapig tart?",
         "`PER.SZÁM(kamat;részlet;jelenérték;jövőérték)`"
        ],
        [
         "Mekkora a kamat?",
         "`RÁTA(darab;részlet;jelenérték)`"
        ]
       ]
      },
      {
       "t": "p",
       "s": "**Előjel:** amit kifizetsz, negatív; amit megkapsz, pozitív."
      },
      {
       "t": "h",
       "s": "A „0%-os” áruhitel"
      },
      {
       "t": "p",
       "s": "150 000 Ft-os telefon, 36 hónapig havi 6000 Ft. Összesen 216 000 Ft-ot fizetsz. Mennyi a kamat?"
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "=RÁTA(36;-6000;150000)*12"
      },
      {
       "t": "p",
       "s": "Az eredmény kb. **25,5%** évente! Az eladó csak a „havi 6000”-et mondja."
      },
      {
       "t": "h",
       "s": "Havi megtakarítás"
      },
      {
       "t": "p",
       "s": "15 éven át havi 30 000 Ft, évi 7%: `=JBÉ(7%/12;180;-30000)` ≈ **9 508 869 Ft**. Ebből a saját befizetésed 5 400 000 Ft, a többi kamat."
      },
      {
       "t": "hiba",
       "s": "A jövőbeli hozam nem garantált, és az **infláció** is eszi: ha a pénzromlás is 7%, a vásárlóerőd nem nőtt. Ezek számolási gyakorlatok, nem pénzügyi tanácsok."
      },
      {
       "t": "h",
       "s": "Hiteltáblázat egyetlen képlettel"
      },
      {
       "t": "p",
       "s": "A sorokban az évek (A3:A7), az oszlopokban a kamatlábak (B2:F2), a hitel a B1-ben:"
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "=-RÉSZLET(B$2/12;$A3*12;$B$1)"
      },
      {
       "t": "h",
       "s": "Gyakorlótáblázat"
      },
      {
       "t": "racs",
       "s": "penzugy"
      },
      {
       "t": "racs",
       "s": "aruhitel"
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
      },
      {
       "f": "Mennyit kell havonta félretenni, hogy 3 év múlva 1 200 000 Ft-od legyen évi 2% mellett?",
       "m": [
        {
         "t": "p",
         "s": "`=RÉSZLET(2%/12;36;0;1200000)` ≈ **−32 371 Ft**. A harmadik paraméter (jelenérték) 0, a negyedik a célösszeg."
        }
       ]
      },
      {
       "f": "Ellenőrizd programmal az áruhitelt! Havi 2,125% kamattal számolva hány forint marad a 36. hónap végén? Kerekíts egészre!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "tartozás = 150000\nfor hónap in range(36):\n    tartozás = tartozás * 1.02125 - 6000\nprint(round(tartozás))"
        },
        {
         "t": "p",
         "s": "Csak 198 Ft marad a 150 000-ből, tehát a havi 2,125% (évi 25,5%) jó becslés."
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           198
          ]
         }
        ],
        "n": "Minden hónapban előbb rászámolod a kamatot, aztán levonod a 6000 Ft-ot."
       }
      },
      {
       "f": "Kb. 32 ezer Ft-ot tennél félre havonta. Mi változik, ha kétszer annyi idő alatt gyűjtesz?",
       "m": [
        {
         "t": "p",
         "s": "A havi összeg **kevesebb** lesz a felénél (kb. 15,7 ezer Ft), mert a kamat hosszabb ideig dolgozik neked."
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
      },
      {
       "t": "v",
       "k": "Ismered a részletet, a hitelt és a hónapok számát. Melyik függvény adja a kamatot?",
       "v": [
        "RÁTA",
        "RÉSZLET",
        "JBÉ",
        "PER.SZÁM"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Összesen hány forintot fizetsz, ha 36 hónapig havi 6000 Ft a részlet?",
       "v": [
        "216000",
        "216 000",
        "216 000 Ft"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "7% a hozam és 7% az infláció. Mennyivel vehetsz többet a pénzedből?",
       "v": [
        "nem vehetsz többet",
        "14%-kal",
        "7%-kal",
        "duplájával"
       ],
       "m": ""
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
      },
      {
       "f": "jelenérték",
       "m": "a pénz mai értéke, hitelnél a felvett összeg"
      },
      {
       "f": "infláció",
       "m": "az árak általános emelkedése, a pénz vásárlóerejének csökkenése"
      }
     ],
     "fo": [
      {
       "c": "Kész megoldás: előbb próbáld meg egyedül!",
       "z": null,
       "l": [
        {
         "u": "11/tablazatkezeles/megoldas/Pénzügyi_megoldás.xlsx",
         "n": "Pénzügyi_megoldás.xlsx",
         "m": 16233
        }
       ]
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
      "képlettel adsz meg feltételes formázást",
      "áttekinthetővé teszel egy nagy táblát, és egymásra épülő szabályokkal színezel"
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
      },
      {
       "t": "h",
       "s": "Mit jelent a „nagy”?"
      },
      {
       "t": "p",
       "s": "A felvételi tábla 150 **rekord** (sor, egy jelentkező) és 10 **mező** (oszlop, egy tulajdonság). A **Kód** a kulcs: egyértelműen azonosít, mert két azonos nevű jelentkező is lehet. Az Összesen **számított mező**."
      },
      {
       "t": "h",
       "s": "Ne vessz el benne"
      },
      {
       "t": "ul",
       "s": [
        "**Panelek rögzítése:** Nézet > Ablaktábla rögzítése. Állj a B2-re: az első sor és az első oszlop marad a helyén.",
        "**Oszlop elrejtése:** az adat megmarad, csak nem látszik.",
        "**Csoportosítás, tagolás:** a + és − gombbal becsukható részek.",
        "Ctrl + nyíl: ugrás a tömb szélére, Ctrl + Shift + nyíl: kijelölés odáig."
       ]
      },
      {
       "t": "h",
       "s": "Szabályok sorrendje"
      },
      {
       "t": "p",
       "s": "Feltételes formázásnál több szabály is igaz lehet egy cellára. A **fentebb** álló nyer, ha ugyanazt a tulajdonságot állítják. „Leállítás, ha igaz”: a lejjebb lévőket meg sem nézi."
      },
      {
       "t": "tab",
       "s": [
        [
         "Cél",
         "Képlet"
        ],
        [
         "csíkos sorok",
         "`=MARADÉK(SOR();2)=0`"
        ],
        [
         "sakktábla",
         "`=MARADÉK(SOR()+OSZLOP();2)=0`"
        ],
        [
         "pontszám a tagozat szerint",
         "`=ÉS($D2=\"reál\";H2>=45)`"
        ]
       ]
      },
      {
       "t": "p",
       "s": "**Adatsáv, színskála, ikon:** képlet nélkül is látszik, ki áll jól."
      },
      {
       "t": "h",
       "s": "Ismétlődések"
      },
      {
       "t": "p",
       "s": "Adatok > Ismétlődések eltávolítása **törli** a fölösleget. Ha csak a különböző értékek listája kell: másold az oszlopot máshová, és ott futtasd. Új Excelben: `=EGYEDI(E2:E151)`."
      },
      {
       "t": "hiba",
       "s": "Rendezésnél az egész táblát jelöld ki! Ha csak a nevek oszlopát rendezed, a pontok másokéi lesznek, és ezt utólag nem lehet kitalálni."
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
       ],
       "fo": [
        {
         "u": "11/tablazatkezeles/felveteli.xlsx",
         "n": "felveteli.xlsx",
         "m": 20331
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
       ],
       "fo": [
        {
         "u": "11/tablazatkezeles/felveteli.xlsx",
         "n": "felveteli.xlsx",
         "m": 20331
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
       ],
       "fo": [
        {
         "u": "11/tablazatkezeles/felveteli.xlsx",
         "n": "felveteli.xlsx",
         "m": 20331
        }
       ]
      },
      {
       "f": "Hogyan írod feltételtáblába: „a franciát tanuló humánosok, meg mindenki, aki 48 pontnál többet írt magyarból”?",
       "m": [
        {
         "t": "p",
         "s": "Fejléc: Tagozat, Nyelv1, Magyar. Első sor: humán, francia, üres. Második sor: üres, üres, >48. Soron belül ÉS, sorok között VAGY."
        }
       ]
      },
      {
       "f": "A sakktáblamintához mit ad a képlet az A1, B1 és A2 cellában?",
       "m": [
        {
         "t": "p",
         "s": "A1: 1 + 1 = 2, maradék 0: igaz. B1: 1 + 2 = 3: hamis. A2: 2 + 1 = 3: hamis. Tehát átlósan ismétlődik, ez a sakktábla."
        }
       ]
      },
      {
       "f": "Nyisd meg a felveteli.xlsx fájlt, alakítsd táblázattá, és rendezd tagozat, azon belül csökkenő összpontszám szerint! Mi a lépések sorrendje?",
       "m": [
        {
         "t": "p",
         "s": "Kattints az adatok közé, Ctrl + T (rovatfejek pipa). Adatok > Rendezés: 1. kulcs Tagozat, A–Z; Új szint: Összesen, a legnagyobbtól. Az eredeti sorrend név szerinti volt, így a Név oszlop A–Z rendezése visszaállítja."
        }
       ],
       "fo": [
        {
         "u": "11/tablazatkezeles/felveteli.xlsx",
         "n": "felveteli.xlsx",
         "m": 20331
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
      },
      {
       "t": "v",
       "k": "Két feltételes szabály is a hátteret állítaná. Melyik érvényesül?",
       "v": [
        "a listában feljebb lévő",
        "a később készült",
        "mindkettő keverve",
        "egyik sem"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért kell a Kód mező, ha van név?",
       "v": [
        "két jelentkezőt is hívhatnak ugyanúgy",
        "mert rövidebb",
        "a rendezéshez kötelező",
        "a diagramhoz"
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
      },
      {
       "f": "rekord",
       "m": "az adattábla egy sora, egy egyed összes adata"
      },
      {
       "f": "panelek rögzítése",
       "m": "görgetéskor is látható sorok és oszlopok beállítása"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "11/tablazatkezeles/felveteli.xlsx",
         "n": "felveteli.xlsx",
         "m": 20331
        }
       ]
      },
      {
       "c": "Kész megoldás: előbb próbáld meg egyedül!",
       "z": null,
       "l": [
        {
         "u": "11/tablazatkezeles/megoldas/Felvételi_megoldás.xlsx",
         "n": "Felvételi_megoldás.xlsx",
         "m": 117684
        }
       ]
      }
     ]
    },
    {
     "id": "rszsszegkimutatsfelttele47-52",
     "cim": "Részösszeg, kimutatás, feltételes számítás",
     "o": "47–52",
     "cel": [
      "kimutatást készítesz több szempont szerint",
      "több feltétellel számolsz",
      "kétdimenziós összesítőt készítesz képlettel és kimutatással is"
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
       "s": "A kimutatás négy doboza"
      },
      {
       "t": "p",
       "s": "A mezőket húzással osztod el: **Oszlopok** (Tagozat), **Sorok** (Nem), **Értékek** (Kód, Matematika, Magyar), **Szűrők** (például Nyelv1). Az Értékeknél az alapértelmezés számnál összeg, szövegnél darab. Átváltás: Értékmező-beállítások > Átlag, ugyanitt az egyéni név és a számformátum."
      },
      {
       "t": "tipp",
       "s": "A Kód darabszáma adja a **létszámot**, mert minden sorban pontosan egy van."
      },
      {
       "t": "h",
       "s": "Ugyanez képlettel"
      },
      {
       "t": "p",
       "s": "Az N1:P1-ben a tagozatok, az M2:M7-ben a nyelvek:"
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "=DARABHATÖBB($E$2:$E$151;$M2;$D$2:$D$151;N$1)"
      },
      {
       "t": "p",
       "s": "A tartományok teljesen rögzítettek, a feltételek **vegyesen**: a nyelv oszlopa, a tagozat sora. Próbáld ki az alábbi gyakorlótáblában!"
      },
      {
       "t": "tab",
       "s": [
        [
         "Szempont",
         "Kimutatás",
         "Képlet"
        ],
        [
         "elkészítés",
         "gyors, egérrel",
         "lassabb, gondolkodni kell"
        ],
        [
         "frissülés",
         "kézzel kell",
         "azonnal"
        ],
        [
         "átrendezés",
         "egy húzás",
         "új képletek"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Adatbázisfüggvények"
      },
      {
       "t": "p",
       "s": "`AB.MEZŐ` egyetlen rekord mezőjét adja vissza. Ha több rekord illik a feltételre, `#SZÁM!`, ha egy sem, `#ÉRTÉK!` hiba. A feltételtábla fejléce **betűre pontosan** egyezzen!"
      },
      {
       "t": "h",
       "s": "Nyelvi csoportok beosztása"
      },
      {
       "t": "p",
       "s": "Hány csoport kell, ha legfeljebb 15 fő fér egybe? 34 franciásnál `=KEREK.FEL(34/15;0)` = 3. A csoport száma a nyelven belüli sorszámból: `=KEREK.FEL(DARABTELI($E$2:E2;E2)/15;0)`. A `$E$2:E2` egyre hosszabbodó tartomány: megmondja, hányadik ilyen nyelvű a sorban."
      },
      {
       "t": "h",
       "s": "Gyakorlótáblázat"
      },
      {
       "t": "racs",
       "s": "felveteli"
      },
      {
       "t": "racs",
       "s": "nyelvtag"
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
       ],
       "fo": [
        {
         "u": "11/tablazatkezeles/felveteli.xlsx",
         "n": "felveteli.xlsx",
         "m": 20331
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
       ],
       "fo": [
        {
         "u": "11/tablazatkezeles/felveteli.xlsx",
         "n": "felveteli.xlsx",
         "m": 20331
        }
       ]
      },
      {
       "f": "Van-e összefüggés a tagozat és az első nyelv között? Milyen kimutatással nézed meg, és mire figyelsz?",
       "m": [
        {
         "t": "p",
         "s": "Sorok: Nyelv1, Oszlopok: Tagozat, Értékek: Kód darabszáma, **az oszlopösszeg százalékában**. Azért százalék, mert a tagozatok létszáma eltér (67, 38, 45): a puszta darabszám félrevezet."
        }
       ],
       "fo": [
        {
         "u": "11/tablazatkezeles/felveteli.xlsx",
         "n": "felveteli.xlsx",
         "m": 20331
        }
       ]
      },
      {
       "f": "Egy intézménylistában megyénként, azon belül járásonként kell az iskolák száma. Hogyan rendezel a részösszeg előtt?",
       "m": [
        {
         "t": "p",
         "s": "Első kulcs: vármegye, második: járás. Aztán két részösszeg egymás után, a másodiknál a „Jelenlegi részösszegek lecserélése” kikapcsolva."
        }
       ],
       "fo": [
        {
         "u": "11/tablazatkezeles/kir_mukodo_intezmenyek_2021_06_28.xlsx",
         "n": "kir_mukodo_intezmenyek_2021_06_28.xlsx",
         "m": 894725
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
      },
      {
       "t": "v",
       "k": "Mi adja a létszámot a kimutatásban?",
       "v": [
        "a Kód mező darabszáma",
        "a Kód mező összege",
        "a Matematika átlaga",
        "a Név összege"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent a `$E$2:E2` lefelé másolva?",
       "v": [
        "egyre hosszabb tartományt",
        "mindig egy cellát",
        "hibát",
        "a teljes oszlopot"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Hány csoport kell 33 tanulónak, ha egybe legfeljebb 15 fő járhat?",
       "v": [
        "3",
        "három"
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
      },
      {
       "f": "adatbázisfüggvény",
       "m": "feltételtáblával dolgozó függvény, például AB.SZUM"
      }
     ],
     "fo": [
      {
       "c": "",
       "z": null,
       "l": [
        {
         "u": "11/tablazatkezeles/felveteli.xlsx",
         "n": "felveteli.xlsx",
         "m": 20331
        },
        {
         "u": "11/tablazatkezeles/kir_mukodo_intezmenyek_2021_06_28.xlsx",
         "n": "kir_mukodo_intezmenyek_2021_06_28.xlsx",
         "m": 894725
        }
       ]
      },
      {
       "c": "Kész megoldás: előbb próbáld meg egyedül!",
       "z": null,
       "l": [
        {
         "u": "11/tablazatkezeles/megoldas/Felvételi_megoldás.xlsx",
         "n": "Felvételi_megoldás.xlsx",
         "m": 117684
        }
       ]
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
      "kulcsokat és kapcsolatokat adsz meg",
      "megnevezed az adatmodelleket, és ellenőrzöd, jó-e a terved"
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
      },
      {
       "t": "h",
       "s": "Mi az adatbázis?"
      },
      {
       "t": "p",
       "s": "Összetartozó adatok rendezett gyűjteménye, amelyet **adatbázis-kezelő rendszer** tárol, védi, és sokan használhatják egyszerre. Már a papíros anyakönyv is ilyen volt: soronként egy ember, oszloponként egy tulajdonság."
      },
      {
       "t": "tab",
       "s": [
        [
         "Modell",
         "Felépítése",
         "Példa"
        ],
        [
         "hierarchikus",
         "fa: mindennek egy szülője van",
         "mappaszerkezet"
        ],
        [
         "hálós",
         "bármi bármihez kapcsolódhat",
         "úthálózat"
        ],
        [
         "**relációs**",
         "táblák, közös mezőkkel összekötve",
         "szinte minden iskolai, webes adatbázis"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Ugyanaz köznapi szóval és szakszóval:"
      },
      {
       "t": "tab",
       "s": [
        [
         "Köznapi szó",
         "Szakszó"
        ],
        [
         "tábla",
         "reláció"
        ],
        [
         "sor",
         "rekord"
        ],
        [
         "oszlop",
         "mező (attribútum)"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Négy szabály a jó táblához"
      },
      {
       "t": "ol",
       "s": [
        "Egy cellában **egy** adat legyen (ne „angol, német”).",
        "Legyen **kulcs**: ha nincs természetes (rendszám, adószám), adj sorszámot.",
        "Ne tárolj **kiszámíthatót** (életkor, bruttó ár) és magától változót.",
        "Ha egy adat sok sorban ismétlődik, tedd **külön táblába**."
       ]
      },
      {
       "t": "p",
       "s": "E lépések neve **normalizálás**. Haszna: nincs ellentmondás, kisebb a tárhely, egy helyen kell javítani."
      },
      {
       "t": "h",
       "s": "Milyen a kapcsolat? Két kérdés dönt"
      },
      {
       "t": "p",
       "s": "„Egy A-hoz hány B tartozhat?” és „Egy B-hez hány A?” Ha mindkettőre „több” a válasz, kapcsolótábla kell."
      },
      {
       "t": "tab",
       "s": [
        [
         "Páros",
         "Egyikből",
         "Másikból",
         "Típus"
        ],
        [
         "város – ország",
         "egy országhoz sok város",
         "egy városhoz egy ország",
         "1 : N"
        ],
        [
         "film – színész",
         "egy filmben sok színész",
         "egy színész sok filmben",
         "N : M"
        ],
        [
         "költő – költemény",
         "egy költőnek sok verse",
         "egy versnek egy szerzője",
         "1 : N"
        ],
        [
         "bolt – vásárló",
         "egy boltban sok vásárló",
         "egy vásárló sok boltban",
         "N : M"
        ]
       ]
      },
      {
       "t": "hiba",
       "s": "A kapcsolótábla nem csak két azonosító lehet: ide kerül az is, ami a **párhoz** tartozik. A jegy nem a diáké és nem a tantárgyé, hanem a diák–tantárgy pároshoz és egy naphoz tartozik."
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
      },
      {
       "f": "Melyik mező hibás és miért: diák(azonosító, név, születési dátum, életkor, telefonszámok, osztályfőnök neve)?",
       "m": [
        {
         "t": "p",
         "s": "**Életkor:** kiszámítható, és változik. **Telefonszámok:** több adat egy cellában, külön tábla kell. **Osztályfőnök neve:** az osztálytól függ, nem a diáktól; legyen osztály tábla, és a diáknál csak az osztály azonosítója."
        }
       ]
      },
      {
       "f": "Egy diáknak több e-mail-címe is lehet. Mi a megoldás?",
       "m": [
        {
         "t": "p",
         "s": "email(**cím**, diákazonosító). Az e-mail-cím egyedi, így lehet kulcs; egy diákhoz több sor tartozhat (1 : N)."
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
      },
      {
       "t": "v",
       "k": "Egy bolygóhoz több hold tartozik, egy hold csak egy bolygó körül kering. Milyen kapcsolat?",
       "v": [
        "1 : N",
        "N : M",
        "1 : 1",
        "nincs kapcsolat"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hová kerül a mozijegy ára, ha előadásonként más?",
       "v": [
        "az előadás táblába",
        "a film táblába",
        "a néző táblába",
        "a terem táblába"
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
      },
      {
       "f": "normalizálás",
       "m": "a táblák átalakítása úgy, hogy ne legyen bennük fölösleges ismétlődés"
      },
      {
       "f": "reláció",
       "m": "a relációs adatmodell táblája"
      }
     ]
    },
    {
     "id": "tervezmhelytaximenzajavt55-66",
     "cim": "Tervezőműhely: taxi, menza, javítás, könyvtár",
     "o": "55–66",
     "cel": [
      "szöveges leírásból önállóan jutsz el a kész táblaszerkezetig",
      "SQL-ben is létrehozod, kulcsokkal és hivatkozási integritással"
     ],
     "b": [
      {
       "t": "h",
       "s": "A tervezés öt lépése"
      },
      {
       "t": "ol",
       "s": [
        "Írj **típusmondatot** valódi adatokkal.",
        "Húzd alá a változó szavakat: ezek a mezők.",
        "Csoportosítsd: miről szól az adott adat? Ezek a táblák.",
        "Adj kulcsot, és rajzold be a kapcsolatokat.",
        "Tölts be 3–4 próbasort, és tedd fel a várható kérdéseket. Ha valamire nem tudsz válaszolni, hiányzik egy mező."
       ]
      },
      {
       "t": "h",
       "s": "Kidolgozott példa: taxi"
      },
      {
       "t": "p",
       "s": "„Az ABC-123 rendszámú, 4 személyes Skodát Kiss Péter vezette, amikor október 5-én 8:10-kor a Fő térről a repülőtérre vitt két utast 7800 Ft-ért.”"
      },
      {
       "t": "tab",
       "s": [
        [
         "Tábla",
         "Mezők"
        ],
        [
         "autó",
         "**rendszám**, típus, férőhely"
        ],
        [
         "sofőr",
         "**azonosító**, név, telefon"
        ],
        [
         "fuvar",
         "**azonosító**, rendszám, sofőrazonosító, indulás, honnan, hová, utasok, díj"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A fuvar a két N : M viszonyban álló dolog (autó és sofőr) közti kapcsolótábla, saját adatokkal."
      },
      {
       "t": "h",
       "s": "Létrehozás SQL-lel"
      },
      {
       "t": "p",
       "s": "A **FOREIGN KEY** jelöli az idegen kulcsot. A gép ezután nem enged nem létező autóra hivatkozni."
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "CREATE TABLE autó (\n  rendszám TEXT PRIMARY KEY,\n  típus TEXT NOT NULL,\n  férőhely INTEGER\n);\nCREATE TABLE fuvar (\n  azonosító INTEGER PRIMARY KEY,\n  rendszám TEXT,\n  hová TEXT,\n  díj INTEGER CHECK (díj >= 0),\n  FOREIGN KEY (rendszám) REFERENCES autó(rendszám)\n);\nINSERT INTO autó VALUES ('ABC-123', 'Skoda', 4), ('XYZ-987', 'Toyota', 6);\nINSERT INTO fuvar (rendszám, hová, díj) VALUES ('ABC-123', 'repülőtér', 7800), ('ABC-123', 'Fő tér', 2100);\nSELECT autó.típus, SUM(díj) AS bevétel\nFROM autó JOIN fuvar ON autó.rendszám = fuvar.rendszám\nGROUP BY autó.típus;"
      },
      {
       "t": "p",
       "s": "Az azonosítót nem adtuk meg: a **számláló** magától nő. MySQL-ben ehhez az `AUTO_INCREMENT` szó kell."
      },
      {
       "t": "tab",
       "s": [
        [
         "Megszorítás",
         "Mit véd?"
        ],
        [
         "PRIMARY KEY",
         "egyedi, és nem üres"
        ],
        [
         "NOT NULL",
         "kötelező kitölteni"
        ],
        [
         "CHECK",
         "csak értelmes érték"
        ],
        [
         "FOREIGN KEY",
         "csak létező rekordra mutat"
        ]
       ]
      },
      {
       "t": "tipp",
       "s": "**Hivatkozási integritás** Accessben: a kapcsolat szerkesztésénél pipálod be. A „kaszkádolt törlés” az autóval együtt a fuvarjait is törli: kétszer gondold meg!"
      }
     ],
     "gy": [
      {
       "f": "Tervezz könyvtári adatbázist! „Nagy Anna (olvasójegy: 4411) március 2-án kikölcsönözte az Egri csillagok 3. példányát, és március 20-án visszahozta.”",
       "m": [
        {
         "t": "p",
         "s": "olvasó(**olvasójegy**, név), könyv(**azonosító**, szerző, cím), példány(**leltári szám**, könyvazonosító, állapot), kölcsönzés(**azonosító**, olvasójegy, leltári szám, kivétel, visszahozás). A könyv és a **példány** két külön dolog! Üres visszahozás: még kint van."
        }
       ]
      },
      {
       "f": "Tervezz e-naplót: diák, tantárgy, jegy, tanár!",
       "m": [
        {
         "t": "p",
         "s": "diák(**azonosító**, név, osztály), tantárgy(**azonosító**, név), tanár(**azonosító**, név), jegy(**azonosító**, diákazonosító, tantárgyazonosító, tanárazonosító, dátum, érték, típus). A `típus`: rendes vagy témazáró. Átlagot nem tárolunk, mert kiszámítható."
        }
       ]
      },
      {
       "f": "Hozz létre SQL-lel egy könyv táblát (azonosító kulcs, cím, oldal), vigyél fel két könyvet, és listázd a 200 oldalnál hosszabbak címét! Két könyv: Egri csillagok, 560 oldal és Abigél, 180 oldal.",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "CREATE TABLE könyv (azonosító INTEGER PRIMARY KEY, cím TEXT, oldal INTEGER);\nINSERT INTO könyv (cím, oldal) VALUES ('Egri csillagok', 560), ('Abigél', 180);\nSELECT cím FROM könyv WHERE oldal > 200;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "CREATE TABLE könyv (azonosító INTEGER PRIMARY KEY, cím TEXT, oldal INTEGER);\nINSERT INTO könyv (cím, oldal) VALUES ('Egri csillagok', 560), ('Abigél', 180);\nSELECT cím FROM könyv WHERE oldal > 200;",
        "n": ""
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Miért külön tábla a könyv és a példány?",
       "v": [
        "egy könyvből több példány is lehet",
        "mert hosszú a cím",
        "mert a példány drágább",
        "nem kell külön"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit akadályoz meg a FOREIGN KEY?",
       "v": [
        "a nem létező rekordra hivatkozást",
        "a lassú keresést",
        "a hosszú neveket",
        "a törölt táblák visszaállítását"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi történik kaszkádolt törlésnél, ha törlöd az autót?",
       "v": [
        "a fuvarjai is törlődnek",
        "hibaüzenet jön",
        "a fuvarok új autót kapnak",
        "semmi"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mit jelent az üres visszahozási dátum a kölcsönzésnél? Egy szóval: a könyv még…",
       "v": [
        "kint",
        "kint van",
        "kikölcsönzött"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "megszorítás",
       "m": "az adatbázisban rögzített szabály, amely kizárja a hibás adatot"
      },
      {
       "f": "kaszkádolt törlés",
       "m": "a hivatkozott rekorddal együtt a rá mutatók is törlődnek"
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
      "szövegfájlból importálsz",
      "biztosan választasz típust, és mentést készítesz"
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
      },
      {
       "t": "h",
       "s": "Típusok négy rendszerben"
      },
      {
       "t": "tab",
       "s": [
        [
         "Adat",
         "Access",
         "LibreOffice Base",
         "MySQL",
         "PostgreSQL"
        ],
        [
         "rövid szöveg",
         "rövid szöveg",
         "VARCHAR",
         "VARCHAR(n)",
         "VARCHAR(n)"
        ],
        [
         "egész",
         "hosszú egész",
         "INTEGER",
         "INT",
         "INTEGER"
        ],
        [
         "valós",
         "dupla",
         "DOUBLE",
         "DOUBLE",
         "DOUBLE PRECISION"
        ],
        [
         "dátum",
         "dátum/idő",
         "DATE",
         "DATE",
         "DATE"
        ],
        [
         "logikai",
         "igen/nem",
         "BOOLEAN",
         "BOOLEAN",
         "BOOLEAN"
        ],
        [
         "számláló",
         "számláló",
         "IDENTITY",
         "AUTO_INCREMENT",
         "SERIAL"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Az **oktatási azonosító** 11 számjegy, mégis szöveg: sosem adod össze, és a hossza rögzített."
      },
      {
       "t": "h",
       "s": "Weboldalból adatbázis"
      },
      {
       "t": "p",
       "s": "A városok adatbázisa így készült: Wikipédia-táblázat → táblázatkezelő (fölösleges oszlop, lábjegyzet, mértékegység törlése) → mentés **tabulátorral tagolt UTF-8** szövegfájlba → import. A megye nevét azonosítóra cserélték, ez volt a normalizálás."
      },
      {
       "t": "hiba",
       "s": "Az import után mindig nézz utána a szélsőségeknek: legkisebb, legnagyobb, üres. A tankönyvi forrásfájlban például **Budapest** megyéje a Békés azonosítóját kapta! Budapest egyik vármegyéhez sem tartozik, ezért Békésnél eggyel több várost számol a gép a valóságosnál."
      },
      {
       "t": "h",
       "s": "Biztonsági mentés"
      },
      {
       "t": "ul",
       "s": [
        "Access: a teljes .accdb fájl másolata, dátummal a nevében.",
        "MySQL: exportálás **.sql** fájlba. Ez egy szövegfájl tele CREATE és INSERT parancsokkal: lefuttatva bárhol újraépíti az adatbázist."
       ]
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
      },
      {
       "f": "Keresd meg a hibás adatot! Melyik megyéhez tartozik a táblában Budapest? (Oszlopok: város neve, megye neve.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT város.név, megye.név\nFROM város JOIN megye ON város.megyeazonosító = megye.azonosító\nWHERE város.név = 'Budapest';"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT város.név, megye.név\nFROM város JOIN megye ON város.megyeazonosító = megye.azonosító\nWHERE város.név = 'Budapest';",
        "n": ""
       }
      },
      {
       "f": "Importáld a város.txt és a megye.txt fájlt egy új adatbázisba! Mire figyelsz?",
       "m": [
        {
         "t": "p",
         "s": "Kódolás UTF-8, elválasztó a tabulátor, és hogy az első sor már adat, tehát nincs mezőneveket tartalmazó fejléc. Az azonosító legyen elsődleges kulcs, a lélekszám egész, a terület valós szám. Végül beállítod a kapcsolatot: `város.megyeazonosító` → `megye.azonosító`. Ha elakadsz, a városok.accdb a kész változat."
        }
       ],
       "fo": [
        {
         "u": "11/adatbazis/városok/megye.txt",
         "n": "megye.txt",
         "m": 365
        },
        {
         "u": "11/adatbazis/városok/város.txt",
         "n": "város.txt",
         "m": 10777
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
      },
      {
       "t": "v",
       "k": "Mi van egy .sql mentésben?",
       "v": [
        "az adatbázist felépítő parancsok szövegként",
        "képernyőképek",
        "csak a táblák nevei",
        "titkosított bájtok"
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
      },
      {
       "f": "export",
       "m": "az adatok kiírása más programnak is olvasható fájlba"
      }
     ],
     "fo": [
      {
       "c": "városok: táblák szövegfájlban, importáláshoz",
       "z": null,
       "l": [
        {
         "u": "11/adatbazis/városok/Magyarország városai - Wikipédia.htm",
         "n": "Magyarország városai - Wikipédia.htm",
         "m": 156898
        },
        {
         "u": "11/adatbazis/városok/varosok.sql",
         "n": "varosok.sql",
         "m": 414
        },
        {
         "u": "11/adatbazis/városok/varosok_export.sql",
         "n": "varosok_export.sql",
         "m": 15870
        },
        {
         "u": "11/adatbazis/városok/megye.txt",
         "n": "megye.txt",
         "m": 365
        },
        {
         "u": "11/adatbazis/városok/város.txt",
         "n": "város.txt",
         "m": 10777
        }
       ]
      },
      {
       "c": "étkezés: táblák szövegfájlban, importáláshoz",
       "z": null,
       "l": [
        {
         "u": "11/adatbazis/étkezés/ebéd.txt",
         "n": "ebéd.txt",
         "m": 173464
        },
        {
         "u": "11/adatbazis/étkezés/menü.txt",
         "n": "menü.txt",
         "m": 100
        },
        {
         "u": "11/adatbazis/étkezés/vendég.txt",
         "n": "vendég.txt",
         "m": 9670
        }
       ]
      },
      {
       "c": "javítás: táblák szövegfájlban, importáláshoz",
       "z": null,
       "l": [
        {
         "u": "11/adatbazis/javítás/munka.txt",
         "n": "munka.txt",
         "m": 55510
        },
        {
         "u": "11/adatbazis/javítás/típus.txt",
         "n": "típus.txt",
         "m": 114
        },
        {
         "u": "11/adatbazis/javítás/ügyfél.txt",
         "n": "ügyfél.txt",
         "m": 10308
        }
       ]
      },
      {
       "c": "Adatbázis Accesshez",
       "z": null,
       "l": [
        {
         "u": "11/adatbazis/városok.accdb",
         "n": "városok.accdb",
         "m": 458752
        },
        {
         "u": "11/adatbazis/étkezés.accdb",
         "n": "étkezés.accdb",
         "m": 741376
        },
        {
         "u": "11/adatbazis/javítás.accdb",
         "n": "javítás.accdb",
         "m": 626688
        }
       ]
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
      "helyesen kombinálod az AND, OR, NOT feltételeket",
      "hétköznapi mondatot fordítasz pontos feltétellé"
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
      },
      {
       "t": "h",
       "s": "Miért nem elég a szűrő?"
      },
      {
       "t": "p",
       "s": "A tábla szűrője egyszeri. A **lekérdezés** elmenthető, mindig a friss adatokkal fut, több táblát is összeköt, és más lekérdezés is építhet rá."
      },
      {
       "t": "p",
       "s": "Accessben három arca van: **Tervező nézet** (rács), **SQL-nézet** (szöveg), **Adatlap nézet** (eredmény)."
      },
      {
       "t": "h",
       "s": "Magyarul és logikusan"
      },
      {
       "t": "tab",
       "s": [
        [
         "Így mondjuk",
         "Így értjük"
        ],
        [
         "a megyei jogúak **és** a 100 km²-nél nagyobbak",
         "VAGY: mindkét csoport kell"
        ],
        [
         "megyei jogú, **ugyanakkor** kicsi",
         "ÉS"
        ],
        [
         "nem éri el",
         "`<`"
        ],
        [
         "legfeljebb, nem haladja meg",
         "`<=`"
        ],
        [
         "nem 50 és 100 ezer közötti",
         "`NOT BETWEEN`, vagyis kisebb VAGY nagyobb"
        ]
       ]
      },
      {
       "t": "hiba",
       "s": "A köznapi „és” gyakran VAGY-ot jelent! Kérdezd meg: egyetlen **sorra** nézve mindkettőnek igaznak kell lennie, vagy elég az egyik?"
      },
      {
       "t": "h",
       "s": "A rács és a zárójel"
      },
      {
       "t": "p",
       "s": "„Terület > 100, és (megyei jogú vagy lélekszám > 40 000)” a rácson: a terület feltételét **mindkét** sorba be kell írni. Ha csak az első sorba írod, a 40 000-nél népesebb, de kicsi városok is bekerülnek: 17 helyett 23 sor jön."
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
      },
      {
       "f": "Add meg a 100 km²-nél kisebb területű megyei jogú városokat! (Oszlop: név.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT név FROM város WHERE megyeijogú = 1 AND terület < 100;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT név FROM város WHERE megyeijogú = 1 AND terület < 100;",
        "n": ""
       }
      },
      {
       "f": "Listázd a 150 és 250 km² közötti, nem megyei jogú városokat! (Oszlop: név.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT név FROM város WHERE terület BETWEEN 150 AND 250 AND megyeijogú = 0;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT név FROM város WHERE terület BETWEEN 150 AND 250 AND megyeijogú = 0;",
        "n": ""
       }
      },
      {
       "f": "Mely városok területe NEM 150 és 250 km² közötti, de népességük 50 000 főnél nagyobb? (Oszlop: név.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT név FROM város WHERE terület NOT BETWEEN 150 AND 250 AND lélekszám > 50000;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT név FROM város WHERE terület NOT BETWEEN 150 AND 250 AND lélekszám > 50000;",
        "n": "Kellenek ezek az oszlopok: név, terület."
       }
      },
      {
       "f": "Melyek a 300 km²-nél nagyobb vagy 100 000 főnél népesebb városok? (Oszlop: név.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT név FROM város WHERE terület > 300 OR lélekszám > 100000;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT név FROM város WHERE terület > 300 OR lélekszám > 100000;",
        "n": ""
       }
      },
      {
       "f": "Mely megyei jogú városok népessége nem éri el az 50 000 főt, vagy meghaladja a 100 000-et? (Oszlop: név.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT név FROM város\nWHERE megyeijogú = 1 AND (lélekszám < 50000 OR lélekszám > 100000);"
        },
        {
         "t": "p",
         "s": "Zárójel nélkül minden 100 000-nél nagyobb város bekerülne, a megyei jogtól függetlenül. (Itt véletlenül ugyanaz jön ki, mert mind megyei jogú. Ettől még hibás volna!)"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT név FROM város\nWHERE megyeijogú = 1 AND (lélekszám < 50000 OR lélekszám > 100000);",
        "n": ""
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
      },
      {
       "t": "v",
       "k": "„Kérem a pécsieket és a szegedieket!” Melyik feltétel jó?",
       "v": [
        "város = 'Pécs' OR város = 'Szeged'",
        "város = 'Pécs' AND város = 'Szeged'",
        "város = 'Pécs és Szeged'",
        "NOT város = 'Pécs'"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miben több a lekérdezés a szűrőnél?",
       "v": [
        "elmenthető, és több táblát is összeköt",
        "színesebb",
        "nem kell hozzá adat",
        "gyorsabban nyomtat"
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
      },
      {
       "f": "tervezőrács",
       "m": "az Access felülete, ahol táblázatosan adod meg a mezőket és feltételeket"
      }
     ],
     "fo": [
      {
       "c": "Adatbázis Accesshez",
       "z": null,
       "l": [
        {
         "u": "11/adatbazis/városok.accdb",
         "n": "városok.accdb",
         "m": 458752
        }
       ]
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
      "kiszűröd az ismétlődést",
      "felismered a szöveges összehasonlítás és a rendezés csapdáit"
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
      },
      {
       "t": "h",
       "s": "Kisebb-nagyobb a szövegnél"
      },
      {
       "t": "p",
       "s": "Az a „kisebb”, amelyik az ábécében előrébb áll. A `név < 'M'` az A–L kezdetűeket adja. A `BETWEEN 'Oláh Hanna' AND 'Pintér Lujza'` a két név közöttieket, a határokkal együtt."
      },
      {
       "t": "hiba",
       "s": "Az Access a magyar ábécét ismeri: a **Cs** külön betű, ezért Czirok megelőzi Csonkát. Ez az oldal (SQLite) karakterkód szerint hasonlít: nála Csonka van előbb, az Á pedig a Z mögött. Más rendszer, más sorrend!"
      },
      {
       "t": "h",
       "s": "A minta megtervezése"
      },
      {
       "t": "p",
       "s": "Kit talál meg, aki csak az **utónévre** gondol?"
      },
      {
       "t": "tab",
       "s": [
        [
         "Minta",
         "Megtalálja"
        ],
        [
         "`'%Máté%'`",
         "Nagy Máté, Nagy Máté Péter, de a Máté vezetéknevűt is"
        ],
        [
         "`'% Máté'`",
         "a szöveg végén álló utónevet"
        ],
        [
         "`'% Máté %'`",
         "a középső nevet"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A helyes: `név LIKE '% Máté' OR név LIKE '% Máté %'`. Így a Mátészalka sem csúszik be."
      },
      {
       "t": "p",
       "s": "**Hány neve van?** Két szóköz a névben legalább két utónevet jelent: `LIKE '% % %'`."
      },
      {
       "t": "h",
       "s": "Dátum függvénnyel vagy mintával"
      },
      {
       "t": "tab",
       "s": [
        [
         "Cél",
         "Itt",
         "Access"
        ],
        [
         "év",
         "`substr(dátum, 1, 4) = '2017'`",
         "`Year(dátum) = 2017`"
        ],
        [
         "hónap",
         "`substr(dátum, 6, 2) = '11'`",
         "`Month(dátum) = 11`"
        ],
        [
         "2017. november",
         "`dátum LIKE '2017-11%'`",
         "`dátum LIKE \"2017.11.*\"`"
        ],
        [
         "időszak",
         "`BETWEEN '2017-08-15' AND '2017-09-15'`",
         "`BETWEEN #8/15/2017# AND #9/15/2017#`"
        ]
       ]
      },
      {
       "t": "tipp",
       "s": "Az Access a dátumot 1899. 12. 30-tól számolja napokban, és a korábbi napokat negatív számként kezeli. Így a mohácsi csata napja is tárolható."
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
      },
      {
       "f": "Kik azok az ügyfelek, akiknek legalább két utónevük van? (Oszlop: név.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT név FROM ügyfél WHERE név LIKE '% % %';"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT név FROM ügyfél WHERE név LIKE '% % %';",
        "n": ""
       }
      },
      {
       "f": "Kinek B betűs az utóneve az ügyfelek közül? (Oszlop: név.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT név FROM ügyfél WHERE név LIKE '% B%';"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT név FROM ügyfél WHERE név LIKE '% B%';",
        "n": ""
       }
      },
      {
       "f": "Kinek a nevében nincs sem a, sem e betű az ügyfelek közül? Az ékezetes á és é más betű. (Oszlop: név.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT név FROM ügyfél WHERE név NOT LIKE '%a%' AND név NOT LIKE '%e%';"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT név FROM ügyfél WHERE név NOT LIKE '%a%' AND név NOT LIKE '%e%';",
        "n": ""
       }
      },
      {
       "f": "Az Oláh Hannától Pintér Lujzáig tartó ügyfelek tartoznak Istvánhoz. Ki az a 15 ember? (Oszlop: név.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT név FROM ügyfél WHERE név BETWEEN 'Oláh Hanna' AND 'Pintér Lujza';"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT név FROM ügyfél WHERE név BETWEEN 'Oláh Hanna' AND 'Pintér Lujza';",
        "n": ""
       }
      },
      {
       "f": "Listázd a 2017 novemberében bejelentett munkákat! (Oszlopok: id, bejelentés.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT id, bejelentés FROM munka WHERE bejelentés LIKE '2017-11%';"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT id, bejelentés FROM munka WHERE bejelentés LIKE '2017-11%';",
        "n": ""
       }
      },
      {
       "f": "Mely munkákat fejezték be a 2017 decemberében kezdődő télen (dec. 1. – febr. 28.)? (Oszlopok: id, befejezés.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT id, befejezés FROM munka WHERE befejezés BETWEEN '2017-12-01' AND '2018-02-28';"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT id, befejezés FROM munka WHERE befejezés BETWEEN '2017-12-01' AND '2018-02-28';",
        "n": ""
       }
      },
      {
       "f": "Mely napokon jött vendég 11:40 előtt? Minden nap egyszer szerepeljen! (Oszlop: dátum.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT DISTINCT dátum FROM ebéd WHERE érkezés < '11:40:00';"
        },
        {
         "t": "p",
         "s": "20 nap jön ki a 21-ből. A hiányzó napot egyszerű tagadással **nem** kapod meg, mert az `érkezés >= '11:40:00'` minden napra igaz valakinél. A megoldás a Segédlekérdezés leckében van."
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT DISTINCT dátum FROM ebéd WHERE érkezés < '11:40:00';",
        "n": ""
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
      },
      {
       "t": "v",
       "k": "Miért rossz a `LIKE '%Máté%'` az utónév keresésére?",
       "v": [
        "a Máté vezetéknevűt és a Mátészalkát is megtalálja",
        "túl rövid",
        "nem talál semmit",
        "csak nagybetűvel működik"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik minta talál legalább két szóközt?",
       "v": [
        "'% % %'",
        "'%_%'",
        "'_ _'",
        "'% %'"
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
      },
      {
       "f": "mintaillesztés",
       "m": "szöveg vizsgálata helyettesítő karaktereket tartalmazó mintával"
      }
     ],
     "fo": [
      {
       "c": "Adatbázis Accesshez",
       "z": null,
       "l": [
        {
         "u": "11/adatbazis/étkezés.accdb",
         "n": "étkezés.accdb",
         "m": 741376
        },
        {
         "u": "11/adatbazis/javítás.accdb",
         "n": "javítás.accdb",
         "m": 626688
        }
       ]
      }
     ]
    },
    {
     "id": "rendezsstbbtbla85-92",
     "cim": "Rendezés és több tábla",
     "o": "85–92",
     "cel": [
      "rendezed az eredményt, és kiválasztod az első néhányat",
      "összekapcsolsz táblákat",
      "többkulcsú rendezést és különleges kapcsolatot is megadsz"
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
      },
      {
       "t": "h",
       "s": "A szövegként tárolt szám"
      },
      {
       "t": "p",
       "s": "A vendégek közt van 18/A házszám is, ezért a mező típusa eredetileg szöveg. Szövegként a 46 **megelőzi** a 8-at, mert a 4 kisebb a 8-nál. Nézd meg:"
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "SELECT DISTINCT utca, CAST(házszám AS TEXT) AS házszám\nFROM vendég\nWHERE település = 'Nagyfalu'\nORDER BY utca, CAST(házszám AS TEXT);"
      },
      {
       "t": "p",
       "s": "Jó tervezéssel a szám és az „/A” külön mező."
      },
      {
       "t": "h",
       "s": "Rendezés oszlopszámmal"
      },
      {
       "t": "p",
       "s": "`ORDER BY 3, 1` a harmadik, azon belül az első **megjelenített** oszlop szerint rendez. Kényelmes, de ha átrendezed a SELECT-et, elromlik."
      },
      {
       "t": "h",
       "s": "Hol a legelső, hol a legutolsó?"
      },
      {
       "t": "p",
       "s": "A legkisebb: `ORDER BY x LIMIT 1`. A legnagyobb: fordítsd meg a sorrendet: `ORDER BY x DESC LIMIT 1`. Ha ismétlődhet az érték (melyik nap kértek először desszertet?), kell a DISTINCT is."
      },
      {
       "t": "h",
       "s": "Kapcsolat, amelyet te adsz meg"
      },
      {
       "t": "p",
       "s": "A város és a megye között **két** kapcsolat van: a város benne van a megyében, és a megyének székhelye egy város. „Mi a székhelye annak a megyének, ahol Sellye van?” – ehhez a város tábla **kétszer** kell:"
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "SELECT székhely.név\nFROM város, megye, város AS székhely\nWHERE város.megyeazonosító = megye.azonosító\n  AND megye.megyeszékhelyazonosító = székhely.azonosító\n  AND város.név = 'Sellye';"
      },
      {
       "t": "tipp",
       "s": "Csak azokat a táblákat vedd fel, amelyekre szükség van, de a köztük lévő **hidat** is! 4000 sort átnézni egy cím miatt fölösleges."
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
      },
      {
       "f": "Melyik a három legnagyobb területű város? (Oszlopok: név, terület.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT név, terület FROM város ORDER BY terület DESC LIMIT 3;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT név, terület FROM város ORDER BY terület DESC LIMIT 3;",
        "n": ""
       }
      },
      {
       "f": "Melyik a legkisebb népességű a 200 km²-nél nagyobb, nem megyei jogú városok közül? (Oszlop: név.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT név FROM város WHERE megyeijogú = 0 AND terület > 200 ORDER BY lélekszám LIMIT 1;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT név FROM város WHERE megyeijogú = 0 AND terület > 200 ORDER BY lélekszám LIMIT 1;",
        "n": ""
       }
      },
      {
       "f": "Melyik volt az első öt nap, amikor desszertet kértek? (Oszlop: dátum.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT DISTINCT dátum FROM ebéd WHERE desszert = 1 ORDER BY dátum LIMIT 5;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT DISTINCT dátum FROM ebéd WHERE desszert = 1 ORDER BY dátum LIMIT 5;",
        "n": ""
       }
      },
      {
       "f": "Melyik nap mit evett Bakos Gergely? Dátum szerint rendezve! (Oszlopok: dátum, menü neve.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT ebéd.dátum, menü.név\nFROM vendég, ebéd, menü\nWHERE vendég.azonosító = ebéd.vendégazonosító\n  AND ebéd.menüazonosító = menü.azonosító\n  AND vezetéknév = 'Bakos' AND utónév = 'Gergely'\nORDER BY ebéd.dátum;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT ebéd.dátum, menü.név\nFROM vendég, ebéd, menü\nWHERE vendég.azonosító = ebéd.vendégazonosító\n  AND ebéd.menüazonosító = menü.azonosító\n  AND vezetéknév = 'Bakos' AND utónév = 'Gergely'\nORDER BY ebéd.dátum;",
        "n": "",
        "rend": 1
       }
      },
      {
       "f": "Mely vegetáriánusok ettek legalább egyszer nem vegetáriánus menüt? Mindenki egyszer! (Oszlopok: vezetéknév, utónév.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT DISTINCT vezetéknév, utónév\nFROM vendég, ebéd, menü\nWHERE vendég.azonosító = ebéd.vendégazonosító\n  AND ebéd.menüazonosító = menü.azonosító\n  AND vegetáriánus = 1 AND menü.név <> 'vegetáriánus';"
        },
        {
         "t": "p",
         "s": "20-ból 19-en. DISTINCT nélkül 62 sor jönne: ennyi ilyen ebéd volt."
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT DISTINCT vezetéknév, utónév\nFROM vendég, ebéd, menü\nWHERE vendég.azonosító = ebéd.vendégazonosító\n  AND ebéd.menüazonosító = menü.azonosító\n  AND vegetáriánus = 1 AND menü.név <> 'vegetáriánus';",
        "n": ""
       }
      },
      {
       "f": "Mikor fejeztek be munkát a Pellérdi úton? (Oszlopok: cím, befejezés.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT cím, befejezés\nFROM ügyfél JOIN munka ON ügyfél.id = munka.ügyfélid\nWHERE cím LIKE 'Pellérdi út%';"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT cím, befejezés\nFROM ügyfél JOIN munka ON ügyfél.id = munka.ügyfélid\nWHERE cím LIKE 'Pellérdi út%';",
        "n": ""
       }
      },
      {
       "f": "Ki volt a cég legelső bejelentője? (Oszlopok: név, bejelentés.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT név, bejelentés\nFROM ügyfél JOIN munka ON ügyfél.id = munka.ügyfélid\nORDER BY bejelentés LIMIT 1;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT név, bejelentés\nFROM ügyfél JOIN munka ON ügyfél.id = munka.ügyfélid\nORDER BY bejelentés LIMIT 1;",
        "n": ""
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
      },
      {
       "t": "v",
       "k": "Szövegként rendezve melyik a helyes növekvő sorrend?",
       "v": [
        "10, 46, 8",
        "8, 10, 46",
        "46, 10, 8",
        "8, 46, 10"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért kell kétszer a város tábla a székhely kereséséhez?",
       "v": [
        "két különböző városról van szó: Sellyéről és a székhelyről",
        "mert sok a város",
        "a rendezés miatt",
        "hogy gyorsabb legyen"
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
      },
      {
       "f": "tábla-álnév",
       "m": "az AS szóval adott második név, ha egy tábla többször szerepel"
      }
     ],
     "fo": [
      {
       "c": "Adatbázis Accesshez",
       "z": null,
       "l": [
        {
         "u": "11/adatbazis/városok.accdb",
         "n": "városok.accdb",
         "m": 458752
        },
        {
         "u": "11/adatbazis/étkezés.accdb",
         "n": "étkezés.accdb",
         "m": 741376
        },
        {
         "u": "11/adatbazis/javítás.accdb",
         "n": "javítás.accdb",
         "m": 626688
        }
       ]
      }
     ]
    },
    {
     "id": "szmtottmezsaggregls93-99",
     "cim": "Számított mező és aggregálás",
     "o": "93–99",
     "cel": [
      "kifejezést számolsz és elnevezel",
      "csoportosítasz GROUP BY segítségével, szűrsz HAVING-gel",
      "idővel, pénzzel és üres értékekkel is helyesen számolsz"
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
      },
      {
       "t": "h",
       "s": "Időtartam: egész számokkal!"
      },
      {
       "t": "p",
       "s": "Accessben az idő a nap törtrésze. A 12 perc a nap 1/120 része, és ez a kettes számrendszerben **végtelen tört**, mint tízesben az 1/3. Ezért a „12 percnél rövidebb” feltételre azok is bekerülnek, akik pontosan 12 percet ültek. Megoldás: számolj **másodpercben**, egészekkel."
      },
      {
       "t": "p",
       "s": "Itt a `strftime('%s', idő)` ad másodpercet, Accessben `Hour(t)*3600 + Minute(t)*60 + Second(t)`."
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "SELECT vezetéknév, utónév, érkezés, távozás,\n       strftime('%s', távozás) - strftime('%s', érkezés) AS másodperc\nFROM vendég JOIN ebéd ON vendég.azonosító = ebéd.vendégazonosító\nORDER BY másodperc\nLIMIT 10;"
      },
      {
       "t": "p",
       "s": "Kilencen pontosan 720 másodpercig ebédeltek, 12 percnél rövidebb ideig **senki**."
      },
      {
       "t": "p",
       "s": "Pythonban is látszik, hogy a tört nem pontos:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "print(0.1 + 0.2 == 0.3)\nprint(0.1 + 0.2)"
      },
      {
       "t": "h",
       "s": "Igaz-hamis a képletben"
      },
      {
       "t": "p",
       "s": "A desszert mező 1 vagy 0. Így a számla: `ár + 500 * desszert`. Aki nem kért, annál 0-t adunk hozzá. Accessben az igaz értéke **−1**, ezért ott `ár - 500 * desszert`, vagy `IIf(desszert; 500; 0)`."
      },
      {
       "t": "h",
       "s": "NULL: a hiányzó adat"
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "SELECT COUNT(*) AS sor, COUNT(befejezés) AS befejezett, COUNT(fizetés) AS kifizetett\nFROM munka;"
      },
      {
       "t": "p",
       "s": "1100 munkából 1097 fejeződött be, és 1095-öt fizettek ki. A `COUNT(mező)` az **üreseket kihagyja**, a `COUNT(*)` minden sort számol. Az AVG is csak a kitöltöttekkel oszt."
      },
      {
       "t": "h",
       "s": "WHERE előbb, HAVING később"
      },
      {
       "t": "p",
       "s": "Ha egy feltételt mindkettővel meg lehet adni (például `dátum = …`), a **WHERE** a jobb: a gép eleve kevesebb sort csoportosít."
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
      },
      {
       "f": "Számold ki a Tolna megyei városok népsűrűségét egészre kerekítve! (Oszlopok: név, népsűrűség.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT város.név, ROUND(lélekszám / terület) AS népsűrűség\nFROM város JOIN megye ON város.megyeazonosító = megye.azonosító\nWHERE megye.név = 'Tolna';"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT város.név, ROUND(lélekszám / terület) AS népsűrűség\nFROM város JOIN megye ON város.megyeazonosító = megye.azonosító\nWHERE megye.név = 'Tolna';",
        "n": ""
       }
      },
      {
       "f": "Mennyit fizettek a vendégek 2020. 10. 08-án, ha a desszert 500 Ft? (Oszlopok: vezetéknév, utónév, fizetendő.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT vezetéknév, utónév, ár + 500 * desszert AS fizetendő\nFROM vendég, ebéd, menü\nWHERE vendég.azonosító = vendégazonosító AND menü.azonosító = menüazonosító\n  AND dátum = '2020-10-08';"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT vezetéknév, utónév, ár + 500 * desszert AS fizetendő\nFROM vendég, ebéd, menü\nWHERE vendég.azonosító = vendégazonosító AND menü.azonosító = menüazonosító\n  AND dátum = '2020-10-08';",
        "n": ""
       }
      },
      {
       "f": "Kik ebédeltek a leghosszabb ideig 2020. 10. 08-án? Az első három! (Oszlopok: vezetéknév, utónév, másodperc.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT vezetéknév, utónév, strftime('%s', távozás) - strftime('%s', érkezés) AS másodperc\nFROM vendég JOIN ebéd ON vendég.azonosító = vendégazonosító\nWHERE dátum = '2020-10-08'\nORDER BY másodperc DESC LIMIT 3;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT vezetéknév, utónév, strftime('%s', távozás) - strftime('%s', érkezés) AS másodperc\nFROM vendég JOIN ebéd ON vendég.azonosító = vendégazonosító\nWHERE dátum = '2020-10-08'\nORDER BY másodperc DESC LIMIT 3;",
        "n": ""
       }
      },
      {
       "f": "Mely munkák anyagára volt pontosan kétszerese a kiszállási díjnak? (Oszlop: a munka id-je.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT munka.id FROM munka JOIN típus ON munka.típusid = típus.id\nWHERE anyagár = 2 * kiszállásidíj;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT munka.id FROM munka JOIN típus ON munka.típusid = típus.id\nWHERE anyagár = 2 * kiszállásidíj;",
        "n": ""
       }
      },
      {
       "f": "Kik fizettek a befejezést követő évben? (Oszlopok: név, befejezés, fizetés.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT név, befejezés, fizetés\nFROM ügyfél JOIN munka ON ügyfél.id = munka.ügyfélid\nWHERE substr(fizetés, 1, 4) - substr(befejezés, 1, 4) = 1;"
        },
        {
         "t": "p",
         "s": "A „fizetés éve nagyobb” feltétel a két évvel később fizetőket is megadná. A „következő évben” pontosan 1 különbség."
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT név, befejezés, fizetés\nFROM ügyfél JOIN munka ON ügyfél.id = munka.ügyfélid\nWHERE substr(fizetés, 1, 4) - substr(befejezés, 1, 4) = 1;",
        "n": ""
       }
      },
      {
       "f": "Hibatípusonként mennyi az átlagos anyagár egészre kerekítve? (Oszlopok: típus neve, átlag.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT típus.név, ROUND(AVG(anyagár)) AS átlag\nFROM munka JOIN típus ON munka.típusid = típus.id\nGROUP BY típus.név;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT típus.név, ROUND(AVG(anyagár)) AS átlag\nFROM munka JOIN típus ON munka.típusid = típus.id\nGROUP BY típus.név;",
        "n": ""
       }
      },
      {
       "f": "Mennyi a legkisebb város lélekszáma, és hányan élnek összesen városban? (Oszlopok: legkisebb, összes.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT MIN(lélekszám) AS legkisebb, SUM(lélekszám) AS összes FROM város;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT MIN(lélekszám) AS legkisebb, SUM(lélekszám) AS összes FROM város;",
        "n": ""
       }
      },
      {
       "f": "Mely megyékben van egynél több megyei jogú város? (Oszlopok: megye neve, darab.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT megye.név, COUNT(*) AS darab\nFROM város JOIN megye ON város.megyeazonosító = megye.azonosító\nWHERE megyeijogú = 1\nGROUP BY megye.név\nHAVING COUNT(*) > 1;"
        },
        {
         "t": "p",
         "s": "A listában Békés is ott van, mert a forrásfájlban Budapest hibásan oda van sorolva. Az adat hibáját a lekérdezés nem javítja ki!"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT megye.név, COUNT(*) AS darab\nFROM város JOIN megye ON város.megyeazonosító = megye.azonosító\nWHERE megyeijogú = 1\nGROUP BY megye.név\nHAVING COUNT(*) > 1;",
        "n": ""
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
      },
      {
       "t": "v",
       "k": "Miben különbözik a COUNT(*) és a COUNT(fizetés)?",
       "v": [
        "a második kihagyja az üres mezőket",
        "a második lassabb",
        "az első csak számokat számol",
        "nincs különbség"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért veszélyes tört számokkal egyenlőséget vizsgálni?",
       "v": [
        "a gép nem tárol minden törtet pontosan",
        "tilos az SQL-ben",
        "mert lassú",
        "mert kerekít egészre"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyikkel szűröd a 2019-es munkákat az összegzés előtt?",
       "v": [
        "WHERE",
        "HAVING",
        "GROUP BY",
        "ORDER BY"
       ],
       "m": ""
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
      },
      {
       "f": "lebegőpontos pontatlanság",
       "m": "a törtek kettes számrendszerbeli, véges tárolásából adódó apró eltérés"
      }
     ],
     "fo": [
      {
       "c": "Adatbázis Accesshez",
       "z": null,
       "l": [
        {
         "u": "11/adatbazis/városok.accdb",
         "n": "városok.accdb",
         "m": 458752
        },
        {
         "u": "11/adatbazis/étkezés.accdb",
         "n": "étkezés.accdb",
         "m": 741376
        },
        {
         "u": "11/adatbazis/javítás.accdb",
         "n": "javítás.accdb",
         "m": 626688
        }
       ]
      }
     ]
    },
    {
     "id": "segdlekrdezsshinyzadatok100-108",
     "cim": "Segédlekérdezés és hiányzó adatok",
     "o": "100–108",
     "cel": [
      "egyik lekérdezés eredményét felhasználod a másikban",
      "megtalálod azt, ami nincs: LEFT JOIN, IS NULL, NOT IN",
      "több lépéses kérdést bontasz részekre, és intervallumok fedését vizsgálod"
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
      },
      {
       "t": "h",
       "s": "Három neve, egy elv"
      },
      {
       "t": "tab",
       "s": [
        [
         "Név",
         "Hol él?"
        ],
        [
         "segédlekérdezés",
         "külön elmentett lekérdezés, más lekérdezés használja"
        ],
        [
         "allekérdezés",
         "zárójelben, a másik lekérdezés belsejében"
        ],
        [
         "nézet (VIEW)",
         "az adatbázisban elmentett lekérdezés, táblaként használható"
        ]
       ]
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "CREATE VIEW megyestat AS\nSELECT megye.név AS megye, COUNT(*) AS db\nFROM város JOIN megye ON város.megyeazonosító = megye.azonosító\nGROUP BY megye.név;\nSELECT megye FROM megyestat\nWHERE db = (SELECT db FROM megyestat WHERE megye = 'Heves') AND megye <> 'Heves';"
      },
      {
       "t": "p",
       "s": "Hevesben 11 város van, és egyetlen másik megyében ugyanennyi."
      },
      {
       "t": "h",
       "s": "Ki kivel találkozott?"
      },
      {
       "t": "p",
       "s": "Két időszak akkor fedi egymást, ha **én előbb jöttem, mint te mentél, és később mentem, mint te jöttél**. Nem kell a négyféle elhelyezkedést külön vizsgálni:"
      },
      {
       "t": "kod",
       "ny": "keplet",
       "s": "én.érkezés < te.távozás AND én.távozás > te.érkezés"
      },
      {
       "t": "p",
       "s": "Ugyanez jó teremfoglalásnál, moziműsornál, műszakbeosztásnál."
      },
      {
       "t": "h",
       "s": "A „nincs” kérdések receptje"
      },
      {
       "t": "ol",
       "s": [
        "Mi az **alaphalmaz**? (minden nap, minden vendég)",
        "Írd meg azt a lekérdezést, amely a **rosszakat** adja.",
        "Az alaphalmazból vedd ki őket: `NOT IN` vagy `LEFT JOIN … IS NULL`."
       ]
      },
      {
       "t": "hiba",
       "s": "„Mely napokon fogyott legfeljebb 80 desszert?” A `HAVING COUNT(*) <= 80` **kihagyja** azt a napot, amikor egy sem fogyott, mert amiből nulla van, azt nincs mit megszámolni. Itt a `SUM(desszert) <= 80` jó, mert minden ebéd sora részt vesz benne."
      },
      {
       "t": "hiba",
       "s": "Ha a NOT IN utáni lista akár egy NULL-t tartalmaz, az eredmény **üres** lesz! Írd hozzá: `WHERE mező IS NOT NULL`."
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
      },
      {
       "f": "Melyik napon nem jött senki 11:40 előtt? (Oszlop: dátum, egyszer.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT DISTINCT dátum FROM ebéd\nWHERE dátum NOT IN (SELECT dátum FROM ebéd WHERE érkezés < '11:40:00');"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT DISTINCT dátum FROM ebéd\nWHERE dátum NOT IN (SELECT dátum FROM ebéd WHERE érkezés < '11:40:00');",
        "n": ""
       }
      },
      {
       "f": "Mely városok lélekszáma kisebb, mint Visegrádé? (Oszlop: név.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT név FROM város WHERE lélekszám < (SELECT lélekszám FROM város WHERE név = 'Visegrád');"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT név FROM város WHERE lélekszám < (SELECT lélekszám FROM város WHERE név = 'Visegrád');",
        "n": ""
       }
      },
      {
       "f": "Hány város területe kisebb az átlagosnál? (Oszlop: darab.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT COUNT(*) AS darab FROM város WHERE terület < (SELECT AVG(terület) FROM város);"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT COUNT(*) AS darab FROM város WHERE terület < (SELECT AVG(terület) FROM város);",
        "n": ""
       }
      },
      {
       "f": "Kikkel találkozhatott Nagy Ferenc ebéd közben 2020. 10. 05-én? Őt magát ne írd ki! (Oszlopok: vezetéknév, utónév.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT v.vezetéknév, v.utónév\nFROM vendég AS v JOIN ebéd AS e ON v.azonosító = e.vendégazonosító,\n     (SELECT vendégazonosító, érkezés, távozás\n      FROM vendég JOIN ebéd ON vendég.azonosító = vendégazonosító\n      WHERE vezetéknév = 'Nagy' AND utónév = 'Ferenc' AND dátum = '2020-10-05') AS nf\nWHERE e.dátum = '2020-10-05'\n  AND e.érkezés < nf.távozás AND e.távozás > nf.érkezés\n  AND e.vendégazonosító <> nf.vendégazonosító;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT v.vezetéknév, v.utónév\nFROM vendég AS v JOIN ebéd AS e ON v.azonosító = e.vendégazonosító,\n     (SELECT vendégazonosító, érkezés, távozás\n      FROM vendég JOIN ebéd ON vendég.azonosító = vendégazonosító\n      WHERE vezetéknév = 'Nagy' AND utónév = 'Ferenc' AND dátum = '2020-10-05') AS nf\nWHERE e.dátum = '2020-10-05'\n  AND e.érkezés < nf.távozás AND e.távozás > nf.érkezés\n  AND e.vendégazonosító <> nf.vendégazonosító;",
        "n": ""
       }
      },
      {
       "f": "Mely megyékben nincs 50 000 főnél népesebb város? (Oszlop: név.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT név FROM megye\nWHERE azonosító NOT IN (SELECT megyeazonosító FROM város WHERE lélekszám > 50000);"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT név FROM megye\nWHERE azonosító NOT IN (SELECT megyeazonosító FROM város WHERE lélekszám > 50000);",
        "n": ""
       }
      },
      {
       "f": "Melyik vegetáriánus vendég nem evett soha mást, csak vegetáriánus (D) menüt? (Oszlopok: vezetéknév, utónév.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT vezetéknév, utónév FROM vendég\nWHERE vegetáriánus = 1\n  AND azonosító NOT IN (SELECT vendégazonosító FROM ebéd WHERE menüazonosító <> 'D');"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT vezetéknév, utónév FROM vendég\nWHERE vegetáriánus = 1\n  AND azonosító NOT IN (SELECT vendégazonosító FROM ebéd WHERE menüazonosító <> 'D');",
        "n": ""
       }
      },
      {
       "f": "Mely napokon fogyott legfeljebb 80 desszert? (Oszlopok: dátum, darab.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT dátum, SUM(desszert) AS darab FROM ebéd GROUP BY dátum HAVING SUM(desszert) <= 80;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT dátum, SUM(desszert) AS darab FROM ebéd GROUP BY dátum HAVING SUM(desszert) <= 80;",
        "n": ""
       }
      },
      {
       "f": "Mely megyei jogú városok nem megyeszékhelyek? (Oszlop: név.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT név FROM város\nWHERE megyeijogú = 1 AND azonosító NOT IN (SELECT megyeszékhelyazonosító FROM megye);"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT név FROM város\nWHERE megyeijogú = 1 AND azonosító NOT IN (SELECT megyeszékhelyazonosító FROM megye);",
        "n": ""
       }
      },
      {
       "f": "Milyen típusú javítást kért Katona Lara, amit Mezei Fanni nem? (Oszlop: típus neve, egyszer.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT DISTINCT típus.név\nFROM típus JOIN munka ON típus.id = típusid JOIN ügyfél ON ügyfél.id = ügyfélid\nWHERE ügyfél.név = 'Katona Lara'\n  AND típus.id NOT IN (SELECT típusid FROM munka JOIN ügyfél ON ügyfél.id = ügyfélid\n                       WHERE ügyfél.név = 'Mezei Fanni');"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT DISTINCT típus.név\nFROM típus JOIN munka ON típus.id = típusid JOIN ügyfél ON ügyfél.id = ügyfélid\nWHERE ügyfél.név = 'Katona Lara'\n  AND típus.id NOT IN (SELECT típusid FROM munka JOIN ügyfél ON ügyfél.id = ügyfélid\n                       WHERE ügyfél.név = 'Mezei Fanni');",
        "n": ""
       }
      },
      {
       "f": "Mely hibatípusok fordultak elő többször, mint a villany? (Oszlop: típus neve.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT típus.név\nFROM típus JOIN munka ON típus.id = típusid\nGROUP BY típus.név\nHAVING COUNT(*) > (SELECT COUNT(*) FROM típus JOIN munka ON típus.id = típusid WHERE típus.név = 'villany');"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT típus.név\nFROM típus JOIN munka ON típus.id = típusid\nGROUP BY típus.név\nHAVING COUNT(*) > (SELECT COUNT(*) FROM típus JOIN munka ON típus.id = típusid WHERE típus.név = 'villany');",
        "n": ""
       }
      },
      {
       "f": "Naponta hányan ették ugyanazt a menüt, és választottak ugyanúgy desszertet, mint Németh Sára? Őt ne számold! (Oszlopok: dátum, darab.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "SELECT e.dátum, COUNT(*) AS darab\nFROM ebéd AS e,\n     (SELECT vendégazonosító, dátum, menüazonosító, desszert\n      FROM vendég JOIN ebéd ON vendég.azonosító = vendégazonosító\n      WHERE vezetéknév = 'Németh' AND utónév = 'Sára') AS ns\nWHERE e.dátum = ns.dátum AND e.menüazonosító = ns.menüazonosító\n  AND e.desszert = ns.desszert AND e.vendégazonosító <> ns.vendégazonosító\nGROUP BY e.dátum;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "SELECT e.dátum, COUNT(*) AS darab\nFROM ebéd AS e,\n     (SELECT vendégazonosító, dátum, menüazonosító, desszert\n      FROM vendég JOIN ebéd ON vendég.azonosító = vendégazonosító\n      WHERE vezetéknév = 'Németh' AND utónév = 'Sára') AS ns\nWHERE e.dátum = ns.dátum AND e.menüazonosító = ns.menüazonosító\n  AND e.desszert = ns.desszert AND e.vendégazonosító <> ns.vendégazonosító\nGROUP BY e.dátum;",
        "n": ""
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
      },
      {
       "t": "v",
       "k": "Mikor fedi egymást két időszak?",
       "v": [
        "ha mindkettő a másik vége előtt kezdődik",
        "ha egyszerre kezdődnek",
        "ha ugyanolyan hosszúak",
        "ha az egyik a másik után jön"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi az első lépés egy „ki nem…” kérdésnél?",
       "v": [
        "megkeresem azokat, akikre igaz, és kiveszem őket az összesből",
        "a <> jelet használom",
        "törlöm a rekordokat",
        "rendezek"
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
      },
      {
       "f": "nézet (VIEW)",
       "m": "elmentett lekérdezés, amely táblaként használható"
      },
      {
       "f": "komplementer halmaz",
       "m": "az alaphalmaz azon elemei, amelyek nincsenek a részhalmazban"
      }
     ],
     "fo": [
      {
       "c": "Adatbázis Accesshez",
       "z": null,
       "l": [
        {
         "u": "11/adatbazis/városok.accdb",
         "n": "városok.accdb",
         "m": 458752
        },
        {
         "u": "11/adatbazis/étkezés.accdb",
         "n": "étkezés.accdb",
         "m": 741376
        },
        {
         "u": "11/adatbazis/javítás.accdb",
         "n": "javítás.accdb",
         "m": 626688
        }
       ]
      }
     ]
    },
    {
     "id": "jelentsrlapmdostlekrdezs109-120",
     "cim": "Jelentés, űrlap, módosító lekérdezések",
     "o": "109–120",
     "cel": [
      "jelentést és űrlapot tervezel",
      "biztonságosan módosítasz és törölsz SQL-lel",
      "jól használható űrlapot tervezel, és táblák közötti módosítást írsz"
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
      },
      {
       "t": "h",
       "s": "Jelentés készítése varázslóval"
      },
      {
       "t": "ol",
       "s": [
        "Tábla vagy lekérdezés és a mezők kiválasztása.",
        "Csoportosítás: dátumnál az Access alapból **havi**; naponkéntihez a Csoportosítási beállítások > Normál.",
        "Rendezés és **Összesítési beállítások** (összeg, átlag).",
        "Utómunka Tervező nézetben: mezőszélesség, ékezetes oszlopfejek, pénznem."
       ]
      },
      {
       "t": "p",
       "s": "Ha nem minden adat kell, vagy számított mező is szerepel, előbb készíts **lekérdezést**, és a jelentés abból dolgozzon."
      },
      {
       "t": "h",
       "s": "Az űrlap gyilkos hibája: a puszta azonosító"
      },
      {
       "t": "p",
       "s": "„Ügyfél: 166” – ki az a 166? **Beviteli lista** (legördülő) kell: a név látszik, de az azonosító tárolódik. Mivel két Farkas Boglárka és két Szabó Máté is van az ügyfelek között, a cím vagy a település is jelenjen meg!"
      },
      {
       "t": "tab",
       "s": [
        [
         "Védelem",
         "Példa"
        ],
        [
         "beviteli maszk",
         "irányítószám: pontosan 4 számjegy"
        ],
        [
         "érvényességi szabály",
         "`>=1000 And <=2500`"
        ],
        [
         "érvényesítési szöveg",
         "„Az ár 1000 és 2500 Ft közötti lehet.”"
        ],
        [
         "legördülő lista",
         "csak létező település"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Adatkezelés lépései"
      },
      {
       "t": "p",
       "s": "**INSERT, UPDATE, DELETE** együtt az adatmanipulációs utasítások (DML). A módosítás nem vonható vissza, ezért: SELECT → ellenőrzés → mentés → módosítás."
      },
      {
       "t": "p",
       "s": "Feltétel egy másik táblából:"
      },
      {
       "t": "kod",
       "ny": "sql",
       "s": "SELECT id, anyagár FROM munka WHERE típusid = (SELECT id FROM típus WHERE név = 'klíma') LIMIT 3;\nUPDATE munka SET anyagár = anyagár * 1.27\nWHERE típusid = (SELECT id FROM típus WHERE név = 'klíma');\nSELECT id, anyagár FROM munka WHERE típusid = (SELECT id FROM típus WHERE név = 'klíma') LIMIT 3;"
      },
      {
       "t": "hiba",
       "s": "Ha ezt kétszer futtatod, az áfa kétszer kerül rá! A módosítás nem „beállít”, hanem **változtat**. (Az oldal frissítése visszaállítja az adatokat.)"
      },
      {
       "t": "h",
       "s": "Törlés idegen kulccsal"
      },
      {
       "t": "p",
       "s": "Ha az ügyfélnek van munkája, a hivatkozási integritás nem engedi törölni. Előbb a munkáit, aztán őt. Az elfelejtéshez való jog (GDPR) szerint kérheti az adatai törlését, de a számlákat a törvényben előírt ideig meg kell őrizni."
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
      },
      {
       "f": "A 3333-as irányítószám megszűnt, helyette 3330 kell. Módosíts, majd listázd a 3330-asokat! (Oszlopok: id, irszám.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "UPDATE ügyfél SET irszám = '3330' WHERE irszám = '3333';\nSELECT id, irszám FROM ügyfél WHERE irszám = '3330';"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "UPDATE ügyfél SET irszám = '3330' WHERE irszám = '3333';\nSELECT id, irszám FROM ügyfél WHERE irszám = '3330';",
        "n": ""
       }
      },
      {
       "f": "Drágítsd a menüket 10%-kal, és írd ki az új árakat egészre kerekítve! (Oszlopok: név, ár.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "UPDATE menü SET ár = ROUND(ár * 1.1);\nSELECT név, ár FROM menü;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "UPDATE menü SET ár = ROUND(ár * 1.1);\nSELECT név, ár FROM menü;",
        "n": ""
       }
      },
      {
       "f": "Töröld Katona Lara munkáit, majd írd ki, hány munka maradt! (Oszlop: darab.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "DELETE FROM munka WHERE ügyfélid IN (SELECT id FROM ügyfél WHERE név = 'Katona Lara');\nSELECT COUNT(*) AS darab FROM munka;"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "DELETE FROM munka WHERE ügyfélid IN (SELECT id FROM ügyfél WHERE név = 'Katona Lara');\nSELECT COUNT(*) AS darab FROM munka;",
        "n": ""
       }
      },
      {
       "f": "A nagyfalui Kőrös utca új neve Tisza utca. Írd át a vendégeknél, majd listázd az ott lakókat! (Oszlopok: vezetéknév, utónév, utca.)",
       "m": [
        {
         "t": "kod",
         "ny": "sql",
         "s": "UPDATE vendég SET utca = 'Tisza utca' WHERE település = 'Nagyfalu' AND utca = 'Kőrös utca';\nSELECT vezetéknév, utónév, utca FROM vendég WHERE település = 'Nagyfalu' AND utca = 'Tisza utca';"
        }
       ],
       "e": {
        "ny": "sql",
        "k": "",
        "m": "UPDATE vendég SET utca = 'Tisza utca' WHERE település = 'Nagyfalu' AND utca = 'Kőrös utca';\nSELECT vezetéknév, utónév, utca FROM vendég WHERE település = 'Nagyfalu' AND utca = 'Tisza utca';",
        "n": ""
       }
      },
      {
       "f": "Tervezz űrlapot új ebéd rögzítésére! Milyen vezérlő kerül az egyes mezőkhöz?",
       "m": [
        {
         "t": "p",
         "s": "Vendég: legördülő lista névvel és településsel. Menü: rádiógomb vagy lista (4 lehetőség). Dátum: naptár, alapérték a mai nap. Desszert: jelölőnégyzet. Érkezés, távozás: időmező, ellenőrzés: távozás > érkezés. Mentés gomb és magyar nyelvű hibaüzenet."
        }
       ]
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
      },
      {
       "t": "v",
       "k": "Mit lásson a felhasználó az űrlapon az ügyfélazonosító helyett?",
       "v": [
        "legördülő listát nevekkel",
        "a számot",
        "üres mezőt",
        "a teljes táblát"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért nem törölhető egy ügyfél, akinek munkája van?",
       "v": [
        "a hivatkozási integritás védi",
        "mert nincs jelszava",
        "mert túl régi",
        "mindig törölhető"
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
      },
      {
       "f": "DML",
       "m": "adatmanipulációs utasítások: INSERT, UPDATE, DELETE"
      },
      {
       "f": "beviteli maszk",
       "m": "előre megadott minta, amely szerint a mező kitölthető"
      }
     ],
     "fo": [
      {
       "c": "Adatbázis Accesshez",
       "z": null,
       "l": [
        {
         "u": "11/adatbazis/étkezés.accdb",
         "n": "étkezés.accdb",
         "m": 741376
        },
        {
         "u": "11/adatbazis/javítás.accdb",
         "n": "javítás.accdb",
         "m": 626688
        }
       ]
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
      "kritikusan használod az MI válaszait",
      "megítéled az MI hasznát, kockázatát és a felelősség kérdését"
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
      },
      {
       "t": "h",
       "s": "Hogyan jutottunk ide?"
      },
      {
       "t": "p",
       "s": "Az elnevezés az 1950-es évekből való, az áttörés viszont a 2010-es években jött. Három dolog kellett hozzá egyszerre: **sok adat** (internet, telefonok, szenzorok), **sok számítás** (erre készült chipek) és **jobb algoritmusok**."
      },
      {
       "t": "h",
       "s": "Hol találkozol vele?"
      },
      {
       "t": "tab",
       "s": [
        [
         "Terület",
         "Példa"
        ],
        [
         "felismerés",
         "arc, ujjlenyomat, beszéd, kép, dal"
        ],
        [
         "nyelv",
         "fordítás, feliratozás, csevegőrobot"
        ],
        [
         "ajánlás",
         "videó, zene, bolt, reklám"
        ],
        [
         "irányítás",
         "vezető nélküli metró (4-es), robotporszívó, önvezető autó"
        ],
        [
         "előrejelzés",
         "gépek meghibásodása, orvosi képek, időjárás"
        ],
        [
         "alkotás",
         "szöveg, kép, zene, program"
        ]
       ]
      },
      {
       "t": "p",
       "s": "**A robotok közösen tanulnak:** amit az egyik megtanul, azt a többi letöltheti. Mi ezt nem tudjuk."
      },
      {
       "t": "h",
       "s": "Az érem másik oldala"
      },
      {
       "t": "ul",
       "s": [
        "**Deepfake:** valódinak látszó hamis arc, hang vagy videó. Csalásra, lejáratásra használható.",
        "**Munkahelyek:** feladatok tűnnek el, mások születnek.",
        "**Felelősség:** ki a hibás, ha az önvezető autó balesetet okoz? A gyártó, a tulajdonos, a programozó?",
        "**Buborék:** az ajánló mindig a megszokottat adja, ezért egyoldalú képet kapsz a világról.",
        "**Átláthatatlanság:** gyakran a készítő sem tudja megmondani, miért ezt a választ adta."
       ]
      },
      {
       "t": "tipp",
       "s": "Az Európai Unió **MI-rendelete** kockázat szerint szabályoz: van, ami tilos, van, amihez szigorú ellenőrzés kell. 2026 augusztusától a csevegőrobotnál jelezni kell, hogy géppel beszélsz, hacsak ez nem nyilvánvaló."
      },
      {
       "t": "h",
       "s": "Hogyan ellenőrzöd egy MI válaszát?"
      },
      {
       "t": "ol",
       "s": [
        "Kérj forrást, és **nyisd is meg**: a kitalált hivatkozás gyakori hiba.",
        "A számot, dátumot, nevet nézd meg máshol is.",
        "Tedd fel a kérdést fordítva is: ha arra is helyesel, baj van.",
        "A saját tárgyi tudásod dönt: ha nem értesz hozzá, kérdezz meg olyat, aki igen."
       ]
      },
      {
       "t": "h",
       "s": "Okosotthon és IoT"
      },
      {
       "t": "p",
       "s": "Termosztát, izzó, kamera, zár, robotporszívó egy hálózaton. Kényelmes és energiát takarít meg, de minden eszköz **bejárat** is: változtasd meg a gyári jelszót, frissíts, és tedd őket külön (vendég) wifire."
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
      },
      {
       "f": "Egy bank MI-vel dönt a hitelekről, és a régi döntésekből tanul. Mi lehet a baj?",
       "m": [
        {
         "t": "p",
         "s": "Ha a régi ügyintézők hátrányosan bírálták el egy környék lakóit, a gép ezt **szabálynak** tanulja meg, és nagyban folytatja. Ellenőrizni kell a tanulóadatokat, és kell, hogy ember felülbírálhassa a döntést."
        }
       ]
      },
      {
       "f": "Ismerősöd hangján hívnak: baleset, azonnal utalj pénzt. Mit teszel?",
       "m": [
        {
         "t": "p",
         "s": "Leteszem, és **én** hívom vissza a mentett számán. A hang pár másodperces felvételből hamisítható. Jó családi szokás egy előre megbeszélt kérdés, amelyre csak ti tudjátok a választ."
        }
       ]
      },
      {
       "f": "Fejleszd tovább a gépi tanulót: ne egy, hanem a **három** legközelebbi példa szavazzon! Írd meg a tippel(tömeg) függvényt!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "példák = [(2.0, 'kutya'), (3.5, 'macska'), (4.2, 'macska'), (5.0, 'macska'), (12, 'kutya'), (25, 'kutya'), (30, 'kutya')]\n\ndef tippel(tömeg):\n    sorban = sorted(példák, key=lambda p: abs(p[0] - tömeg))\n    állatok = [p[1] for p in sorban[:3]]\n    if állatok.count('macska') >= 2:\n        return 'macska'\n    return 'kutya'"
        },
        {
         "t": "p",
         "s": "Ez a **k legközelebbi szomszéd** módszer, k = 3. Egyetlen kivétel (a csivava) így nem ront el mindent."
        }
       ],
       "e": {
        "ny": "py",
        "k": "példák = [(2.0, 'kutya'), (3.5, 'macska'), (4.2, 'macska'), (5.0, 'macska'), (12, 'kutya'), (25, 'kutya'), (30, 'kutya')]\n\ndef tippel(tömeg):\n    ",
        "t": [
         {
          "ki": [
           "macska"
          ],
          "nem": [
           "kutya"
          ],
          "hiv": "print(tippel(2.4))"
         },
         {
          "ki": [
           "kutya"
          ],
          "nem": [
           "macska"
          ],
          "hiv": "print(tippel(28))"
         },
         {
          "ki": [
           "macska"
          ],
          "nem": [
           "kutya"
          ],
          "hiv": "print(tippel(4))"
         }
        ]
       }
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
      },
      {
       "t": "v",
       "k": "Mi a deepfake?",
       "v": [
        "valódinak látszó, géppel készített hamis kép, hang vagy videó",
        "mélytengeri kábel",
        "vírusirtó",
        "titkosítási eljárás"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért kell külön wifi az okoseszközöknek?",
       "v": [
        "ha feltörik őket, ne férjenek hozzá a gépeidhez",
        "mert gyorsabbak",
        "mert máshogy nem működnek",
        "mert olcsóbb"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mi a három feltétel közül a hiányzó? Sok számítás, jobb algoritmus és sok…",
       "v": [
        "adat"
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
      },
      {
       "f": "deepfake",
       "m": "mesterséges intelligenciával készült, megtévesztően valódi hamis felvétel"
      },
      {
       "f": "biometrikus azonosítás",
       "m": "testi jellemző (arc, ujjlenyomat) alapján történő felismerés"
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
      "megérted a tanúsítvány szerepét",
      "különválasztod a megoldást a megfejtéstől, és végigköveted a tanúsítványláncot"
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
      },
      {
       "t": "h",
       "s": "Szavak pontosan"
      },
      {
       "t": "tab",
       "s": [
        [
         "Fogalom",
         "Jelentése"
        ],
        [
         "nyílt adat",
         "amit el akarsz rejteni"
        ],
        [
         "rejtjeles adat",
         "a titkosított alak, nyilvános csatornán mehet"
        ],
        [
         "algoritmus",
         "az eljárás; nyugodtan lehet közismert"
        ],
        [
         "kulcs",
         "a titok: ezen múlik minden"
        ],
        [
         "megoldás",
         "visszafejtés **kulccsal**: a címzett dolga"
        ],
        [
         "megfejtés",
         "visszafejtés **kulcs nélkül**: a támadó dolga"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Feltörhető-e minden?"
      },
      {
       "t": "p",
       "s": "Nem. A **teljes kipróbálás** 128 bites kulcsnál 2¹²⁸ eset. Számold ki, meddig tartana:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "esetek = 2 ** 128\nmásodpercenként = 10 ** 12\név = esetek / másodpercenként / 3600 / 24 / 365\nprint(f'{esetek} eset')\nprint(f'{év:.1e} év')"
      },
      {
       "t": "p",
       "s": "A gyenge pont az **ember**: a „Fradi123” jelszót a **szótáralapú támadás** pillanatok alatt megtalálja, mert előbb a szavakat, neveket és változataikat próbálja."
      },
      {
       "t": "h",
       "s": "Hitelesítés: két külön kérdés"
      },
      {
       "t": "ul",
       "s": [
        "**Sértetlen?** Nem változott-e útközben az adat.",
        "**Tényleg ő küldte?** A forrás hitelessége."
       ]
      },
      {
       "t": "p",
       "s": "A **CRC-ellenőrzőösszeg** a véletlen hibát kiszúrja, a támadót nem: aki átírja az adatot, új összeget is számol hozzá. A támadó ellen digitális aláírás kell. Az **időbélyeg** azt is igazolja, mikor írták alá."
      },
      {
       "t": "h",
       "s": "Hash, frissítve"
      },
      {
       "t": "tab",
       "s": [
        [
         "Függvény",
         "Hossz",
         "Ma"
        ],
        [
         "MD5",
         "128 bit",
         "feltört"
        ],
        [
         "SHA-1",
         "160 bit",
         "2017-ben két különböző fájlt készítettek azonos hash-sel, már nem ajánlott"
        ],
        [
         "SHA-256",
         "256 bit",
         "biztonságos"
        ]
       ]
      },
      {
       "t": "p",
       "s": "**Hashütközés:** két különböző adat azonos ujjlenyomata. Létezik, mert végtelen sok adat jut véges sok értékre; a jó függvénynél azonban senki sem tud ilyet **készíteni**."
      },
      {
       "t": "h",
       "s": "A közbeékelődő támadó"
      },
      {
       "t": "p",
       "s": "András elkéri Bea nyilvános kulcsát. Útközben Mallory a **sajátját** küldi el helyette, és Bea felé Andrásnak adja ki magát. Mindkét oldal azt hiszi, biztonságos, közben Mallory mindent olvas és átír. A titkosítás tökéletes, csak épp a rossz emberrel."
      },
      {
       "t": "h",
       "s": "Tanúsítványlánc"
      },
      {
       "t": "p",
       "s": "**gyökér-CA** → **alárendelt CA** → **a weboldal tanúsítványa**"
      },
      {
       "t": "ol",
       "s": [
        "A böngésző a weboldaltól indul, és felfelé halad.",
        "Minden lépésnél a kibocsátó nyilvános kulcsával ellenőrzi az aláírást.",
        "A tetején a gyökér-CA **önmagát** írja alá. Megbízunk benne, mert a tanúsítványa az operációs rendszerrel vagy a böngészővel érkezett."
       ]
      },
      {
       "t": "p",
       "s": "Ha a lánc megszakad, lejárt vagy másik névre szól, figyelmeztetést kapsz."
      },
      {
       "t": "hiba",
       "s": "A lakat **nem** azt jelenti, hogy az oldal becsületes! Csak azt, hogy azzal a doménnel beszélsz, amelyik a címsorban áll. Az adathalász is kérhet ingyen tanúsítványt a saját hasonló nevű doménjére."
      },
      {
       "t": "h",
       "s": "E-aláírás a gyakorlatban"
      },
      {
       "t": "p",
       "s": "Magánszemélyként a Digitális Állampolgár (DÁP) alkalmazás **eAláírása** ingyenes. A korábbi, ügyfélkapus hitelesítés (AVDH) megszűnt. Az aláírt PDF-et PDF-olvasóval ellenőrizd: ha a fájl megváltozott, jelez."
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
      },
      {
       "f": "Melyik garantál mit? Írd le: a) CRC b) szimmetrikus titkosítás c) digitális aláírás d) hash önmagában",
       "m": [
        {
         "t": "p",
         "s": "a) Véletlen hiba észlelése. b) Titkosság. c) Sértetlenség **és** a küldő azonossága. d) Ujjlenyomat: csak akkor ér valamit, ha a hash maga megbízható helyről jön."
        }
       ]
      },
      {
       "f": "Írj hash-ellenőrzőt! A mini_hash(szöveg) legyen a leckebeli: h = 7-ről indul, betűnként h = (h * 31 + ord(b)) % 1000003. Kérj be egy üzenetet és a hozzá kapott hash-t; írd ki: „sértetlen” vagy „módosult”!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "def mini_hash(szöveg):\n    h = 7\n    for b in szöveg:\n        h = (h * 31 + ord(b)) % 1000003\n    return h\n\nüzenet = input('Üzenet: ')\nkapott = int(input('Hash: '))\nif mini_hash(üzenet) == kapott:\n    print('sértetlen')\nelse:\n    print('módosult')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "A",
           "282"
          ],
          "ki": [
           "sértetlen"
          ],
          "nem": [
           "módosult"
          ]
         },
         {
          "be": [
           "AB",
           "8808"
          ],
          "ki": [
           "sértetlen"
          ],
          "nem": [
           "módosult"
          ]
         },
         {
          "be": [
           "AB",
           "8809"
          ],
          "ki": [
           "módosult"
          ],
          "nem": [
           "sértetlen"
          ]
         }
        ],
        "n": "Előbb az üzenetet, aztán a hash-t kérd be!"
       }
      },
      {
       "f": "Miért nem elég a digitális aláírás a feltört géped ellen?",
       "m": [
        {
         "t": "p",
         "s": "Mert a titkos kulcsod a gépeden van. Ha ellopják, a **te nevedben** írnak alá. Ezért kell hozzá jelszó, chipkártya vagy telefon, és ezért lehet tanúsítványt visszavonni."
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
      },
      {
       "t": "v",
       "k": "A címzett a kulccsal olvassa el az üzenetet. Mi ez?",
       "v": [
        "megoldás",
        "megfejtés",
        "feltörés",
        "hashelés"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Ki írja alá a gyökér-CA tanúsítványát?",
       "v": [
        "saját maga",
        "a böngésző gyártója",
        "a kormány",
        "a weboldal tulajdonosa"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit bizonyít a lakat a böngészőben?",
       "v": [
        "hogy a címsorban lévő doménnel, titkosítva beszélsz",
        "hogy az oldal becsületes",
        "hogy nincs vírus",
        "hogy magyar az oldal"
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
      },
      {
       "f": "közbeékelődő támadás",
       "m": "a támadó mindkét fél felé a másiknak adja ki magát"
      },
      {
       "f": "hashütközés",
       "m": "két különböző adat azonos hash-értéke"
      },
      {
       "f": "szótáralapú támadás",
       "m": "jelszó feltörése gyakori szavak és változataik kipróbálásával"
      }
     ]
    },
    {
     "id": "rejtjelekcaesarhelyettes125-127",
     "cim": "Rejtjelek: Caesar, helyettesítés, Enigma",
     "o": "125–127",
     "cel": [
      "titkosító és megoldó programot írsz",
      "megérted, miért törhető fel az egyszerű helyettesítés"
     ],
     "b": [
      {
       "t": "h",
       "s": "Caesar-kód"
      },
      {
       "t": "p",
       "s": "Minden betűt az ábécében 3-mal későbbire cserélünk: A → D, B → E, a végén körbeérünk: X → A. A kulcs az eltolás mértéke, összesen 25 értelmes kulcs van. Ennyit kézzel is végig lehet próbálni!"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'\n\ndef caesar(szöveg, kulcs):\n    új = ''\n    for b in szöveg:\n        if b in ABC:\n            új += ABC[(ABC.index(b) + kulcs) % 26]\n        else:\n            új += b\n    return új\n\ntitok = caesar('TALALKOZZUNK ESTE', 3)\nprint(titok)\nprint(caesar(titok, -3))"
      },
      {
       "t": "p",
       "s": "A **% 26** miatt ér körbe. A megoldás ugyanaz a függvény, negatív kulccsal."
      },
      {
       "t": "h",
       "s": "Egyszerű helyettesítés"
      },
      {
       "t": "p",
       "s": "Itt a kulcs egy tetszőlegesen összekevert ábécé. A kulcsok száma 26! ≈ 4 · 10²⁶, ezt nem lehet végigpróbálni. Mégis könnyű feltörni: **betűgyakorisággal**. A leggyakoribb magyar betűk az E és az A; ha a titkos szövegben a Q a leggyakoribb, az valószínűleg az egyik."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "szöveg = 'EZ EGY RÖVID MAGYAR SZÖVEG, AMELYBEN MEGSZÁMOLJUK A BETŰKET'\ndb = {}\nfor b in szöveg:\n    if b.isalpha():\n        db[b] = db.get(b, 0) + 1\nfor b in sorted(db, key=lambda x: -db[x])[:5]:\n    print(b, db[b])"
      },
      {
       "t": "p",
       "s": "További nyomok: egybetűs szó magyarul szinte csak az **a**, az **s** és az **ő** lehet; gyakori a kettőzött betű; a három- és többbetűs végződések (-ban, -nek) ismétlődnek."
      },
      {
       "t": "h",
       "s": "Enigma"
      },
      {
       "t": "p",
       "s": "Német rejtjelező gép a második világháborúból. Tárcsái **minden leütés után** elfordultak, így ugyanaz a betű mindig másra cserélődött: a betűgyakoriság nem segített. Lengyel matematikusok, majd a brit Bletchley Parkban Alan Turing és társai törték fel, elektromechanikus gépekkel. Ez a munka a számítógépek születését is siettette."
      },
      {
       "t": "tab",
       "s": [
        [
         "Módszer",
         "Kulcsok",
         "Hogyan törik?"
        ],
        [
         "Caesar",
         "25",
         "végigpróbálás"
        ],
        [
         "helyettesítés",
         "26!",
         "betűgyakoriság"
        ],
        [
         "Enigma",
         "kb. 10²⁰",
         "ismert szövegrészlet, kezelői hibák, gépek"
        ],
        [
         "AES",
         "2¹²⁸ vagy több",
         "gyakorlatilag sehogy"
        ]
       ]
      }
     ],
     "gy": [
      {
       "f": "Törd fel! A „KHOOR” egy Caesar-kóddal titkosított angol szó, a kulcsot nem tudod. Írasd ki mind a 25 lehetőséget!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'\ntitok = 'KHOOR'\nfor kulcs in range(1, 26):\n    nyílt = ''\n    for b in titok:\n        nyílt += ABC[(ABC.index(b) - kulcs) % 26]\n    print(kulcs, nyílt)"
        },
        {
         "t": "p",
         "s": "A 3-as kulcsnál a HELLO szót kapod."
        }
       ],
       "e": {
        "ny": "py",
        "k": "ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'\ntitok = 'KHOOR'\n",
        "t": [
         {
          "ki": [
           "JGNNQ",
           "HELLO",
           "LIPPS"
          ],
          "sor": 1
         }
        ],
        "n": "Minden sorban a kulcs és a visszafejtett szó álljon!"
       }
      },
      {
       "f": "Írj titkosítót egyszerű helyettesítéssel! A bekért nagybetűs szöveg A–Z betűit a KULCS azonos helyén álló betűjére cseréld, a többi maradjon!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'\nKULCS = 'QWERTYUIOPASDFGHJKLZXCVBNM'\nszöveg = input('Szöveg: ')\ntitok = ''\nfor b in szöveg:\n    if b in ABC:\n        titok += KULCS[ABC.index(b)]\n    else:\n        titok += b\nprint(titok)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "KULCS = 'QWERTYUIOPASDFGHJKLZXCVBNM'\nABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'\n",
        "t": [
         {
          "be": [
           "HELLO"
          ],
          "ki": [
           "ITSSG"
          ]
         },
         {
          "be": [
           "AZ EST"
          ],
          "ki": [
           "QM TLZ"
          ]
         }
        ]
       }
      },
      {
       "f": "Írd meg a megoldót is ugyanezzel a kulccsal!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'\nKULCS = 'QWERTYUIOPASDFGHJKLZXCVBNM'\ntitok = input('Titkos szöveg: ')\nnyílt = ''\nfor b in titok:\n    if b in KULCS:\n        nyílt += ABC[KULCS.index(b)]\n    else:\n        nyílt += b\nprint(nyílt)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "KULCS = 'QWERTYUIOPASDFGHJKLZXCVBNM'\nABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'\n",
        "t": [
         {
          "be": [
           "ITSSG"
          ],
          "ki": [
           "HELLO"
          ]
         },
         {
          "be": [
           "QM TLZ"
          ],
          "ki": [
           "AZ EST"
          ]
         }
        ]
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Miért gyenge a Caesar-kód?",
       "v": [
        "csak 25 kulcsa van",
        "túl hosszú a kulcs",
        "nem lehet megoldani",
        "csak számokra jó"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi törte fel az egyszerű helyettesítést?",
       "v": [
        "a betűk gyakoriságának vizsgálata",
        "a 26! kulcs végigpróbálása",
        "a hash",
        "a CRC"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi volt az Enigma ötlete?",
       "v": [
        "minden leütés után más cseretábla",
        "nagyon hosszú szövegek",
        "képekbe rejtett üzenet",
        "prímszámok"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mi lesz a Z betűből 3-as Caesar-kulccsal?",
       "v": [
        "C"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "Caesar-kód",
       "m": "a betűket az ábécében rögzített számmal eltoló rejtjelezés"
      },
      {
       "f": "betűgyakoriság",
       "m": "az, hogy egy nyelvben melyik betű milyen sűrűn fordul elő"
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
      "jogtisztán használsz fel képet",
      "felépítésük alapján olvasod a címeket, és megítéled a források hitelességét"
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
      },
      {
       "t": "h",
       "s": "IP-cím közelebbről"
      },
      {
       "t": "p",
       "s": "Az IPv4-cím 32 **bit**, azaz 4 bájt: összesen 2³² ≈ 4,3 milliárd cím. Kevesebb, mint ahány eszköz van! Az IPv6 128 bites: 2¹²⁸, ez gyakorlatilag kifogyhatatlan."
      },
      {
       "t": "tab",
       "s": [
        [
         "Parancs",
         "Mit mutat?"
        ],
        [
         "`ipconfig`",
         "a géped címét, az átjárót (Windows)"
        ],
        [
         "`ping cím`",
         "elérhető-e, mennyi idő a válasz"
        ],
        [
         "`tracert cím`",
         "milyen útválasztókon át jut el"
        ]
       ]
      },
      {
       "t": "h",
       "s": "A doménnév: hátulról előre"
      },
      {
       "t": "p",
       "s": "**gep.valami.sulihalozat.hu**"
      },
      {
       "t": "ol",
       "s": [
        "`hu` – legfelső szintű domén (TLD): ország (.hu, .de) vagy fajta (.com, .org, .edu).",
        "`sulihalozat` – második szint: ezt **bejegyeztetik**, ez a tulajdonosé.",
        "`valami` – altartomány.",
        "`gep` – a konkrét gép."
       ]
      },
      {
       "t": "hiba",
       "s": "Az adathalász ezt használja ki: `otpbank.hu.belepes.biztonsag-ellenorzes.com` valódi gazdája **biztonsag-ellenorzes.com**, nem a bank!"
      },
      {
       "t": "h",
       "s": "E-mail részletesen"
      },
      {
       "t": "p",
       "s": "`diák@sulihalozat.hu`: a @ előtt a felhasználó, utána a levelezőkiszolgáló doménje."
      },
      {
       "t": "tab",
       "s": [
        [
         "Mező",
         "Kinek jó?"
        ],
        [
         "Címzett",
         "akinek szól, tőle vársz választ"
        ],
        [
         "Másolat (CC)",
         "tudjon róla; mindenki látja"
        ],
        [
         "Titkos másolat (BCC)",
         "a többiek **nem** látják; sok ismeretlen címzettnél kötelező udvariasság"
        ]
       ]
      },
      {
       "t": "p",
       "s": "**Webes levelező:** bárhonnan, böngészőből. **Telepített levelezőprogram:** offline is olvasható, több fiókot is kezel."
      },
      {
       "t": "h",
       "s": "Azonnali és csoportos formák"
      },
      {
       "t": "tab",
       "s": [
        [
         "Forma",
         "Jellemzője"
        ],
        [
         "csevegés",
         "azonnali, rövid"
        ],
        [
         "VoIP",
         "internetes telefonálás, adatforgalmat használ"
        ],
        [
         "videókonferencia",
         "többen, képernyőmegosztással"
        ],
        [
         "fórum",
         "témánként rendezett, visszakereshető"
        ],
        [
         "blog",
         "egy szerző, hozzászólásokkal"
        ],
        [
         "levelezőlista",
         "fórum e-mailben"
        ],
        [
         "virtuális osztályterem",
         "anyagok, feladatok, értékelés, csevegés egy helyen"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Süti-felugró: mit jelent?"
      },
      {
       "t": "p",
       "s": "Az uniós szabály szerint a **működéshez szükséges** sütikhez nem kell engedély, a **követőkhöz és statisztikaihoz** igen, és ezt bármikor visszavonhatod. „Elutasítom” gomb mindig legyen! Ha törlöd egy oldal sütijeit, kijelentkeztet, és elfelejti a beállításaidat, kosaradat."
      },
      {
       "t": "h",
       "s": "Hiteles-e? Hat kérdés"
      },
      {
       "t": "ol",
       "s": [
        "**Ki** működteti? Van impresszum?",
        "**Ki** a szerző, ért hozzá?",
        "**Mikor** írták, mikor frissítették?",
        "**Miből** dolgozott: vannak forrásai?",
        "**Miért** írta: tájékoztat, vagy el akar adni valamit?",
        "**Hogyan** írta: helyesen, higgadtan, vagy csupa felkiáltójellel?"
       ]
      },
      {
       "t": "p",
       "s": "Tudományos kereső: Google Tudós, BASE. Jogtiszta képhez: a kereső Eszközök > Felhasználási jogok szűrője."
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
      },
      {
       "f": "Melyik eszközt választod: a) nyaralási képek a nagyszülőknek b) kérvény az igazgatónak c) hatfős projekt megbeszélése d) szülői értesítés 28 címre?",
       "m": [
        {
         "t": "p",
         "s": "a) Videóhívás vagy megosztott album, amit könnyen kezelnek. b) E-mail tárggyal, megszólítással, csatolt PDF-fel: hivatalos és visszakereshető. c) Videókonferencia közös jegyzettel. d) E-mail **titkos másolattal** (BCC), hogy ne lássák egymás címét."
        }
       ]
      },
      {
       "f": "Írj programot, amely egy doménnévből kiírja a legfelső szintet és a bejegyzett tartományt! Bemenet: gep.valami.sulihalozat.hu → hu, sulihalozat.hu",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "cím = input('Domén: ')\nr = cím.split('.')\nprint(r[-1])\nprint(r[-2] + '.' + r[-1])"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "gep.valami.sulihalozat.hu"
          ],
          "ki": [
           "hu",
           "sulihalozat.hu"
          ],
          "nem": [
           "valami"
          ]
         },
         {
          "be": [
           "www.python.org"
          ],
          "ki": [
           "org",
           "python.org"
          ],
          "nem": [
           "www"
          ]
         }
        ],
        "n": "Két sor: a legfelső szint, majd a bejegyzett tartomány."
       }
      },
      {
       "f": "Írj IPv4-ellenőrzőt! Négy, ponttal elválasztott szám kell, mindegyik 0 és 255 között. Írd ki: „jó” vagy „hibás”!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "cím = input('IP-cím: ')\nr = cím.split('.')\njó = len(r) == 4\nfor x in r:\n    if not x.isdigit() or int(x) > 255:\n        jó = False\nif jó:\n    print('jó')\nelse:\n    print('hibás')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "192.168.1.10"
          ],
          "ki": [
           "jó"
          ],
          "nem": [
           "hibás"
          ]
         },
         {
          "be": [
           "300.1.2.3"
          ],
          "ki": [
           "hibás"
          ],
          "nem": [
           "jó"
          ]
         },
         {
          "be": [
           "192.168.1"
          ],
          "ki": [
           "hibás"
          ],
          "nem": [
           "jó"
          ]
         },
         {
          "be": [
           "1.2.3.x"
          ],
          "ki": [
           "hibás"
          ],
          "nem": [
           "jó"
          ]
         }
        ]
       }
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
      },
      {
       "t": "v",
       "k": "Kié a `bank.hu.ellenorzes.net` cím?",
       "v": [
        "az ellenorzes.net gazdájáé",
        "a banké",
        "a magyar államé",
        "senkié"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "30 ismeretlen embernek írsz egyszerre. Hová teszed a címeket?",
       "v": [
        "titkos másolatba (BCC)",
        "a Címzett mezőbe",
        "másolatba (CC)",
        "a levél szövegébe"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Hány bites egy IPv6-cím?",
       "v": [
        "128",
        "128 bit"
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
      },
      {
       "f": "domén",
       "m": "az IP-címet helyettesítő, könnyen megjegyezhető, hierarchikus név"
      },
      {
       "f": "BCC",
       "m": "titkos másolat: a címzettek nem látják egymást"
      },
      {
       "f": "VoIP",
       "m": "hangátvitel interneten, internetes telefonálás"
      }
     ]
    },
    {
     "id": "digitlisllampolgrsgjogokkerettanterv",
     "cim": "Digitális állampolgárság: jogok, adatok, zaklatás",
     "o": "kerettanterv",
     "cel": [
      "ismered az e-ügyintézés és az e-gazdaság fogalmait",
      "felismered a személyiséglopást és az online zaklatást, és tudod, mit tegyél"
     ],
     "b": [
      {
       "t": "h",
       "s": "E-világ"
      },
      {
       "t": "tab",
       "s": [
        [
         "Fogalom",
         "Mit jelent?",
         "Példa"
        ],
        [
         "e-közigazgatás",
         "hivatali ügy interneten",
         "kérelem, adóbevallás, időpontfoglalás"
        ],
        [
         "e-gazdaság",
         "vállalkozás a hálózaton",
         "webáruház, számlázó, online bank"
        ],
        [
         "e-egészségügy",
         "egészségügyi adatok online",
         "e-recept, leletek az EESZT-ben"
        ],
        [
         "digitális állampolgár",
         "jogait és kötelességeit online is ismeri",
         "biztonságosan ügyet intéz"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Belépés állami oldalra: DÁP-alkalmazás vagy Ügyfélkapu+. Mindkettő **kétlépcsős**."
      },
      {
       "t": "h",
       "s": "Vásárlás interneten"
      },
      {
       "t": "ul",
       "s": [
        "Nézd meg a céget: név, cím, adószám, elérhetőség. Ha nincs, ne rendelj!",
        "Uniós webáruháznál **14 napon belül** indoklás nélkül elállhatsz (kivétel például az egyedi vagy a felbontott higiéniai termék).",
        "A bankkártyádhoz állíts be internetes limitet, és hagyd jóvá alkalmazásból."
       ]
      },
      {
       "t": "h",
       "s": "GDPR: a te jogaid"
      },
      {
       "t": "p",
       "s": "**Személyes adat** minden, amiből rád lehet ismerni: név, arckép, cím, tartózkodási hely, eszközazonosító. **Különleges adat** az egészségi állapot, a vallás, a származás: szigorúbb védelem jár neki."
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
         "mit tárolnak rólam?"
        ],
        [
         "helyesbítés",
         "javítsák ki"
        ],
        [
         "törlés",
         "töröljék, ha nincs jogalapjuk megtartani"
        ],
        [
         "tiltakozás",
         "ne küldjenek reklámot"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Más emberről készült **portrét** csak az engedélyével tehetsz fel."
      },
      {
       "t": "h",
       "s": "Személyiséglopás"
      },
      {
       "t": "p",
       "s": "Valaki a nevedben hoz létre profilt, vagy a te fiókodból ír. Jelek: ismeretlen belépésről szóló értesítés, ismerőseid furcsa üzenetet kaptak."
      },
      {
       "t": "ol",
       "s": [
        "Másik eszközről **jelszócsere**, kijelentkeztetés minden eszközről.",
        "Kétlépcsős azonosítás bekapcsolása.",
        "Szólj az ismerőseidnek, jelentsd a szolgáltatónak.",
        "Pénzügyi kár esetén azonnal a bankot hívd, aztán a rendőrséget."
       ]
      },
      {
       "t": "h",
       "s": "Online zaklatás"
      },
      {
       "t": "p",
       "s": "Ismétlődő bántás, kirekesztés, megalázó kép terjesztése. Rosszabb, mint az udvari csúfolódás, mert éjjel-nappal elér, sokan látják, és nehéz eltüntetni."
      },
      {
       "t": "ul",
       "s": [
        "**Ne válaszolj**, ne vágj vissza!",
        "**Mentsd el** a bizonyítékot: képernyőkép dátummal.",
        "**Tiltsd le és jelentsd!**",
        "**Szólj** egy felnőttnek, akiben megbízol! Ingyenes, névtelen segítség: Kék Vonal, 116-111."
       ]
      },
      {
       "t": "tipp",
       "s": "Aki látja és továbbküldi, az is részt vesz benne. Aki szól, az segít."
      },
      {
       "t": "h",
       "s": "Digitális lábnyom"
      },
      {
       "t": "p",
       "s": "Amit felteszel, az évekkel később is előkerülhet: állásinterjún, felvételin. Kérdezd meg magadtól: kiraknám ezt az iskolai faliújságra?"
      }
     ],
     "gy": [
      {
       "f": "Egy osztálytárs közös csoportban posztolt egy megalázó képet valakiről. Mi a teendő három szerepben: az érintett, a szemtanú, a csoport kezelője?",
       "m": [
        {
         "t": "p",
         "s": "**Érintett:** képernyőkép, jelentés, felnőtt bevonása. **Szemtanú:** nem lájkol, nem továbbít, privátban megkérdezi az érintettet, hogy van, és szól egy tanárnak. **Kezelő:** képernyőkép után törli, kizárja a feltöltőt, jelzi az osztályfőnöknek."
        }
       ]
      },
      {
       "f": "Egy app a zseblámpa funkcióhoz a névjegyzékedet és a helyzetedet kéri. Mit gondolsz?",
       "m": [
        {
         "t": "p",
         "s": "A lámpához egyik sem kell. **Célhoz kötöttség** elve: csak olyan adatot kérhet, ami a működéséhez szükséges. Megtagadom vagy másikat választok."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Melyik személyes adat?",
       "v": [
        "mindegyik: arckép, tartózkodási hely, telefonszám",
        "csak a név",
        "csak a személyi szám",
        "egyik sem"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Zaklató üzenetet kapsz. Mi az első jó lépés?",
       "v": [
        "elmentem bizonyítéknak, nem válaszolok",
        "visszavágok",
        "törlöm az üzenetet",
        "továbbküldöm mindenkinek"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Hány napod van elállni egy uniós webáruházas vásárlástól?",
       "v": [
        "14",
        "3",
        "30",
        "90"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Mi a Kék Vonal gyerekeknek szóló ingyenes száma?",
       "v": [
        "116111",
        "116-111",
        "116 111"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "személyes adat",
       "m": "minden adat, amely alapján egy ember azonosítható"
      },
      {
       "f": "személyiséglopás",
       "m": "más nevének, fiókjának, adatainak jogtalan használata"
      },
      {
       "f": "digitális lábnyom",
       "m": "az interneten rólad megmaradó adatok összessége"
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
      "Trello-szerű táblával követed a munkát",
      "megtervezed a kritikus utat, és kezeled a jogosultságokat"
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
      },
      {
       "t": "h",
       "s": "Mit rögzíts egy feladatnál?"
      },
      {
       "t": "p",
       "s": "A felelősön és a határidőn túl: **tárgyi feltétel** (kamera, terem), **pénz**, **nehézség** pontszámmal (így mérhető, ki mennyit vállalt), **címke**, **melléklet**, **megjegyzés**. Ha valami elakad, piros címke jelzi."
      },
      {
       "t": "h",
       "s": "Jogosultság"
      },
      {
       "t": "p",
       "s": "Nem kell mindenkinek mindent szerkesztenie. A vezető hív meg embereket, a tagok mozgatják a kártyákat, a **megfigyelő** (például a tanár) csak néz."
      },
      {
       "t": "h",
       "s": "Trello lépésről lépésre"
      },
      {
       "t": "ol",
       "s": [
        "Regisztráció, **munkatér** elnevezése.",
        "**Tábla:** „Iskolabemutató film”. Meghívás: e-mail, hivatkozás vagy QR-kód.",
        "**Listák:** Ötletelés, Teendő, Folyamatban, Kész.",
        "**Kártyák:** „Forgatókönyv írása”. Megnyitva: Tagok, Címke, Dátumok (kezdő, határidő, emlékeztető), Csatolmány, Hely, Ellenőrzőlista.",
        "Aki belekezd, áthúzza a kártyát. Ha mindenki így tesz, egy pillantás elég az állapothoz."
       ]
      },
      {
       "t": "p",
       "s": "Hasonló: Asana, ClickUp, Microsoft Planner. Választás előtt nézd meg, az ingyenes változat **hány tagot** enged!"
      },
      {
       "t": "h",
       "s": "Meddig tart legalább a projekt?"
      },
      {
       "t": "p",
       "s": "Ha A 3 nap, B és C (mindkettő A után) 5 és 2 nap, D (B és C után) 1 nap, akkor A → B → D: 3 + 5 + 1 = **9 nap**. Ez a **kritikus út**: ha itt csúszás van, az egész csúszik. C-nek 3 nap tartaléka van."
      },
      {
       "t": "h",
       "s": "Lezárás"
      },
      {
       "t": "p",
       "s": "A projekt nem a határidőkor ér véget: **bemutatás**, majd **értékelés**. Mi ment jól, mi nem, mit csinálunk legközelebb másképp?"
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
      },
      {
       "f": "Írj programot, amely kiszámolja a fenti projekt legrövidebb idejét! A feladat akkor kezdhető, ha minden előfeltétele kész.",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "feladatok = {'A': (3, []), 'B': (5, ['A']), 'C': (2, ['A']), 'D': (1, ['B', 'C'])}\nkész = {}\nfor név in feladatok:\n    idő, előfeltételek = feladatok[név]\n    kezdés = 0\n    for e in előfeltételek:\n        kezdés = max(kezdés, kész[e])\n    kész[név] = kezdés + idő\nprint(max(kész.values()), 'nap')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "feladatok = {'A': (3, []), 'B': (5, ['A']), 'C': (2, ['A']), 'D': (1, ['B', 'C'])}\n",
        "t": [
         {
          "ki": [
           9
          ]
         }
        ]
       }
      },
      {
       "f": "Osztálykirándulás: a csoportok két költségkeretre (alacsony és magas) készítenek tervet. Milyen szempontok szerint döntsetek?",
       "m": [
        {
         "t": "p",
         "s": "Összköltség fejenként, utazási idő, program mindenkinek (mozgásban korlátozott társ is), időjárástól függő rész, foglalhatóság, felügyelet. Pontozzátok 1–5-ig, a fontosabbat szorozzátok kettővel, táblázatkezelőben."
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
      },
      {
       "t": "v",
       "k": "Mi a kritikus út?",
       "v": [
        "a leghosszabb, egymásra épülő feladatsor, ez adja a projekt idejét",
        "a legveszélyesebb feladat",
        "a legdrágább feladat",
        "a felelősök listája"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Milyen jog kell a tanárnak, ha csak követni akarja a munkát?",
       "v": [
        "megfigyelő",
        "tulajdonos",
        "szerkesztő",
        "semmilyen"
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
      },
      {
       "f": "kritikus út",
       "m": "az egymásra épülő feladatok leghosszabb láncolata"
      }
     ]
    },
    {
     "id": "alkalmazsokasszisztensekkerettanterv",
     "cim": "Alkalmazások, asszisztensek, távmunka",
     "o": "kerettanterv",
     "cel": [
      "specifikációt írsz egy alkalmazáshoz, és megítéled az erőforrásigényét",
      "ismered a segítő technológiákat és a távmunka eszközeit"
     ],
     "b": [
      {
       "t": "h",
       "s": "Alkalmazás választása és specifikációja"
      },
      {
       "t": "p",
       "s": "A **specifikáció** leírja, mit tudjon a program, mielőtt bárki elkezdené írni."
      },
      {
       "t": "tab",
       "s": [
        [
         "Rész",
         "Példa: iskolai menzaalkalmazás"
        ],
        [
         "célcsoport",
         "600 diák, 5 konyhai dolgozó"
        ],
        [
         "funkciók",
         "menü nézése, rendelés, lemondás, allergénszűrő"
        ],
        [
         "platform",
         "Android, iOS, böngésző"
        ],
        [
         "adatok",
         "név, osztály, rendelés; fizetési adat nem"
        ],
        [
         "korlát",
         "lemondás aznap 8 óráig"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Mennyit eszik?"
      },
      {
       "t": "p",
       "s": "**Erőforrásigény:** tárhely, memória, processzor, adatforgalom, akkumulátor. A telefon Beállítások > Akkumulátor, illetve Adatforgalom menüje programonként kiírja. Legtöbbet a videó, a folyamatos helymeghatározás és a háttérben frissítő alkalmazás fogyaszt."
      },
      {
       "t": "p",
       "s": "**Jogosultság:** kamera, mikrofon, hely, névjegyek. Csak azt add meg, ami a működéshez kell; a helynél válaszd a „Csak használat közben” lehetőséget."
      },
      {
       "t": "h",
       "s": "Személyre szabás"
      },
      {
       "t": "p",
       "s": "Kezdőképernyő, sötét mód, betűméret, értesítések, gyorsbeállítások, fókuszmód tanulás idejére. Aki naponta 80 értesítést kap, 80-szor szakad ki a gondolataiból."
      },
      {
       "t": "h",
       "s": "Asszisztens, felolvasó, segítő technológia"
      },
      {
       "t": "tab",
       "s": [
        [
         "Eszköz",
         "Kinek segít?"
        ],
        [
         "képernyőolvasó (TalkBack, VoiceOver, NVDA)",
         "vak, gyengénlátó embernek"
        ],
        [
         "nagyító, erős kontraszt",
         "gyengénlátónak"
        ],
        [
         "automatikus felirat",
         "siket, nagyothalló embernek, zajos buszon mindenkinek"
        ],
        [
         "hangvezérlés, diktálás",
         "mozgáskorlátozottnak, vezetés közben mindenkinek"
        ],
        [
         "felolvasás szövegből",
         "diszlexiásnak, nyelvtanulónak"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A **személyi asszisztens** (Google Asszisztens, Siri) hangra emlékeztet, hív, keres. Ára: a mikrofon folyamatosan várja a hívószót."
      },
      {
       "t": "h",
       "s": "Távmunka és közös munka"
      },
      {
       "t": "p",
       "s": "Kell hozzá: megbízható net, **VPN** a cég belső hálózatához, felhőtárhely, videóhívás, feladatkezelő. Előny: nincs utazás, rugalmas. Hátrány: elmosódik a munka és a pihenés határa, kevesebb a személyes kapcsolat. Megoldás: rögzített munkaidő, külön hely, napi rövid egyeztetés."
      }
     ],
     "gy": [
      {
       "f": "Írj specifikációt egy „Elveszett tárgyak” alkalmazáshoz az iskoládnak!",
       "m": [
        {
         "t": "p",
         "s": "Célcsoport: diákok, portás. Funkciók: talált tárgy feltöltése képpel, hellyel, dátummal; keresés; „Ez az enyém” gomb; átadás rögzítése. Platform: böngésző, hogy ne kelljen telepíteni. Adatok: a megtaláló osztálya elég, neve nem kell. Korlát: 60 nap után törlés. Ellenőrzés: a tulajdonos olyat mondjon a tárgyról, ami a képen nem látszik."
        }
       ]
      },
      {
       "f": "Egy app 300 MB, havonta 1,2 GB adatot forgalmaz, és az akku 18%-át viszi. Mit nézel meg, mielőtt törlöd?",
       "m": [
        {
         "t": "p",
         "s": "Háttérben frissít-e (kikapcsolható), folyamatosan kéri-e a helyzetet, automatikusan lejátssza-e a videókat, csak wifin tölt-e. Sokszor három beállítás megoldja."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi a specifikáció?",
       "v": [
        "annak pontos leírása, mit tudjon a program",
        "a program forráskódja",
        "a felhasználói kézikönyv",
        "a reklámszöveg"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik fogyaszt a legtöbbet?",
       "v": [
        "folyamatos helymeghatározás és videó",
        "sötét mód",
        "ébresztőóra",
        "számológép"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mire kell a VPN távmunkánál?",
       "v": [
        "a cég belső hálózatának biztonságos elérésére",
        "gyorsabb netre",
        "videóvágásra",
        "nyomtatásra"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "specifikáció",
       "m": "a feladat vagy program pontos követelményleírása"
      },
      {
       "f": "képernyőolvasó",
       "m": "a képernyő tartalmát felolvasó, látássérülteket segítő program"
      },
      {
       "f": "VPN",
       "m": "titkosított „alagút” az interneten egy másik hálózathoz"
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
      "megkülönbözteted a felhőszolgáltatások fajtáit",
      "értelmezed az internet-előfizetés adatait, és eszközt választasz"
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
      },
      {
       "t": "h",
       "s": "Egy kis történelem"
      },
      {
       "t": "p",
       "s": "Az 1960-as években kezdték összekötni az első gépeket, a ma is használt **TCP/IP** szabályait az 1970-es években dolgozták ki. Az **internet** maga a hálózat, a **web** (WWW, 1991) csak egy szolgáltatása, ahogy az e-mail is."
      },
      {
       "t": "h",
       "s": "Átviteli közegek részletesen"
      },
      {
       "t": "tab",
       "s": [
        [
         "Közeg",
         "Előny",
         "Hátrány"
        ],
        [
         "csavart érpár (UTP, STP)",
         "olcsó, egyszerű",
         "legfeljebb 100 m"
        ],
        [
         "koaxiális",
         "kilométerekre is jó",
         "vastag, kiszorul"
        ],
        [
         "optikai",
         "leggyorsabb, nem zavarható",
         "túl hajlítva eltörik"
        ],
        [
         "infravörös",
         "nem zavarja a villamos gép",
         "közvetlen rálátás, lassú"
        ],
        [
         "lézer",
         "nehéz lehallgatni",
         "köd, rálátás"
        ],
        [
         "Bluetooth",
         "kevés energia",
         "kb. 10 m"
        ],
        [
         "wifi",
         "nincs kábel",
         "fal, szomszédok"
        ],
        [
         "műhold",
         "bárhol",
         "késleltetés"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Az **árnyékolt** (STP, FTP) kábel zajos helyen, például gépek mellett kell."
      },
      {
       "t": "tab",
       "s": [
        [
         "Wifisáv",
         "Sebesség",
         "Hatótáv"
        ],
        [
         "2,4 GHz",
         "kisebb",
         "nagyobb, átmegy a falon"
        ],
        [
         "5 GHz",
         "nagyobb",
         "kisebb"
        ],
        [
         "6 GHz (Wi-Fi 6E, 7)",
         "legnagyobb",
         "legkisebb"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Késleltetés és sávszélesség"
      },
      {
       "t": "p",
       "s": "**Sávszélesség:** hány autó fér el egymás mellett. **Késleltetés (ping):** mennyi idő alatt ér oda az első. Játékhoz és videóhíváshoz a kis késleltetés, letöltéshez a nagy sávszélesség fontos."
      },
      {
       "t": "p",
       "s": "A geostacionárius műhold 36 000 km-re van. A jel fel és le, majd a válasz ugyanígy: 4 · 36 000 = 144 000 km, ami a fény sebességével (300 000 km/s) kb. **0,5 s**."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "föld_mars_km = 225_000_000\nperc = föld_mars_km / 300_000 / 60\nprint(round(perc, 1), 'perc egy irányba')"
      },
      {
       "t": "p",
       "s": "Ezért a marsjárót nem lehet élőben vezetni."
      },
      {
       "t": "h",
       "s": "„500-as net”: mit veszel?"
      },
      {
       "t": "p",
       "s": "500/40 Mbit/s: letöltés/feltöltés, **maximum**. A szerződésben ott a **garantált** érték is, például 100/10. Ha tartósan ez alatt van, reklamálhatsz. Mérd kábelen, ne wifin!"
      },
      {
       "t": "h",
       "s": "Otthoni doboz"
      },
      {
       "t": "p",
       "s": "**Modem** (a szolgáltató jelét alakítja) + **router** (összeköt az internettel) + **switch** (kábeles eszközök) + **hozzáférési pont** (wifi). A „wifirouter” mind a négy egyben."
      },
      {
       "t": "h",
       "s": "Felhő: miért jó, mire vigyázz?"
      },
      {
       "t": "tab",
       "s": [
        [
         "Előny",
         "Kockázat"
        ],
        [
         "bárhonnan elérhető",
         "net nélkül nincs"
        ],
        [
         "skálázható: annyit fizetsz, amennyit használsz",
         "az ár a szolgáltatótól függ"
        ],
        [
         "szakemberek üzemeltetik",
         "az adatod más gépén van"
        ],
        [
         "egyszerre dolgoztok",
         "rosszul beállított megosztás"
        ]
       ]
      },
      {
       "t": "p",
       "s": "**Megosztás:** megtekintő, hozzászóló, szerkesztő; adott emberekkel vagy „bárki, akinél a hivatkozás megvan”; lejárati idővel is lehet."
      },
      {
       "t": "p",
       "s": "**Kétlépcsős azonosítás:** tudsz valamit (jelszó) **és** van valamid (telefon). Az ellopott jelszó önmagában kevés."
      },
      {
       "t": "tipp",
       "s": "A tankönyv a Skype-ot is említi. Ez a szolgáltatás 2025 májusában megszűnt, helyette a Teams él tovább."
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
      },
      {
       "f": "Négytagú család: két videóhívás (egyenként 3 Mbit/s feltöltés), egy 4K-film (25 Mbit/s letöltés) és egy játék fut egyszerre. Elég-e a 100/5 Mbit/s csomag?",
       "m": [
        {
         "t": "p",
         "s": "Letöltésben bőven (25 + 6 + pár Mbit/s), **feltöltésben nem**: a két videóhívás 6 Mbit/s-ot kérne az 5-ből. A hirdetésben a kisebb számot is nézd!"
        }
       ]
      },
      {
       "f": "Írj programot, amely bekéri a fájl méretét GB-ban és a sebességet Mbit/s-ban, és kiírja a letöltés idejét egész másodpercre! (1 GB = 1000 MB)",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "gb = float(input('Méret (GB): '))\nmbit = float(input('Sebesség (Mbit/s): '))\nprint(round(gb * 1000 * 8 / mbit))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "4",
           "100"
          ],
          "ki": [
           320
          ]
         },
         {
          "be": [
           "1.5",
           "50"
          ],
          "ki": [
           240
          ]
         }
        ]
       }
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
      },
      {
       "t": "v",
       "k": "Melyik érték fontosabb online játéknál?",
       "v": [
        "a kis késleltetés",
        "a nagy tárhely",
        "a nagy letöltési sávszélesség",
        "a wifi neve"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit jelent az 500/40?",
       "v": [
        "letöltés és feltöltés maximuma Mbit/s-ban",
        "ár és hűségidő",
        "garantált sebesség",
        "eszközök száma"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi alakítja át a szolgáltató kábelén érkező jelet?",
       "v": [
        "modem",
        "switch",
        "hozzáférési pont",
        "nyomtató"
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
      },
      {
       "f": "késleltetés (ping)",
       "m": "az adat elküldése és megérkezése között eltelt idő"
      },
      {
       "f": "skálázhatóság",
       "m": "a szolgáltatás rugalmasan bővíthető az igény szerint"
      },
      {
       "f": "garantált sávszélesség",
       "m": "a szerződésben vállalt legkisebb sebesség"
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
      "felidézed a hat egyszerű típusalgoritmust",
      "kiválasztod a megfelelő ciklust, és több úton írsz meg egy típusalgoritmust"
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
      },
      {
       "t": "h",
       "s": "Három építőkő"
      },
      {
       "t": "p",
       "s": "Minden program ebből áll: **szekvencia** (egymás után), **elágazás** (if), **ismétlés** (while, for)."
      },
      {
       "t": "tab",
       "s": [
        [
         "Kérdés",
         "Ciklus"
        ],
        [
         "tudom, min megyek végig",
         "`for`: bejárós"
        ],
        [
         "addig, amíg valami be nem következik",
         "`while`: feltételes"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Mit lehet bejárni?"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "for n in range(2020, 2029, 4):\n    print(n, end=' ')\nprint()\nfor b in 'eb':\n    print(b, end=' ')\nprint()\nember = {'név': 'Debóra', 'magasság': 167}\nfor kulcs in ember:\n    print(kulcs, end=' ')\nprint()\nfor kulcs, érték in ember.items():\n    print(kulcs, '=', érték)"
      },
      {
       "t": "tab",
       "s": [
        [
         "Tulajdonság",
         "lista",
         "szöveg",
         "szótár"
        ],
        [
         "hivatkozás",
         "`l[0]`",
         "`s[0]`",
         "`d['név']`"
        ],
        [
         "módosítható?",
         "igen",
         "**nem**",
         "igen"
        ],
        [
         "bővítés",
         "`append()`",
         "új szöveg `+`-szal",
         "`d['új'] = …`"
        ],
        [
         "ismétlődhet?",
         "igen",
         "igen",
         "a kulcs nem"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Függvény vagy eljárás?"
      },
      {
       "t": "p",
       "s": "A **függvény** értéket ad vissza (`return`), az **eljárás** csak elvégez valamit. Pythonban mindkettő `def`. Írj függvényt, ha ugyanaz a rész kétszer kell, vagy ha a program így olvashatóbb. A főprogram változóit **paraméterként** add át, ne nyúlj hozzájuk belülről!"
      },
      {
       "t": "h",
       "s": "Az eldöntés négy alakja"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "napok = [31, 28, 31, 30]\n#1. while: a strukturált alak\ni = 0\nwhile i < len(napok) and napok[i] != 28:\n    i += 1\nprint(i < len(napok))\n#2. for és break\nvan = False\nfor n in napok:\n    if n == 28:\n        van = True\n        break\nprint(van)\n#3. for és else: az else akkor fut, ha nem volt break\nfor n in napok:\n    if n == 28:\n        print('van')\n        break\nelse:\n    print('nincs')\n#4. rövid alak\nprint(28 in napok)"
      },
      {
       "t": "hiba",
       "s": "Keresésnél a hely lehet **0** is! Az `if hely:` ilyenkor hamisnak veszi. Helyesen: `if hely is not None:`."
      },
      {
       "t": "h",
       "s": "Mikor nem elég a rövid alak?"
      },
      {
       "t": "p",
       "s": "A `sum`, `max`, `count` pontosan a tárolt értékkel dolgozik. Ha **feltétel** van („csak a fagyosak”) vagy **számolni** kell az elemből, a hosszú alak kell."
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
      },
      {
       "f": "Harmincéves háború: addig kérdezz, amíg a felhasználó el nem találja! Rossz tippre írd ki: Rövidebb volt. vagy Hosszabb volt. A végén: Ügyes!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "válasz = None\nwhile válasz != 30:\n    válasz = int(input('Hány évig tartott a harmincéves háború? '))\n    if válasz > 30:\n        print('Rövidebb volt.')\n    elif válasz < 30:\n        print('Hosszabb volt.')\nprint('Ügyes!')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "100",
           "7",
           "30"
          ],
          "ki": [
           "Rövidebb volt",
           "Hosszabb volt",
           "Ügyes"
          ],
          "sor": 1
         },
         {
          "be": [
           "30"
          ],
          "ki": [
           "Ügyes"
          ],
          "nem": [
           "Rövidebb",
           "Hosszabb"
          ]
         }
        ]
       }
      },
      {
       "f": "Listázd a szökőéveket 1848-tól 1900-ig, egy sorban, szóközzel elválasztva!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "for év in range(1848, 1901):\n    if év % 4 == 0 and év % 100 != 0 or év % 400 == 0:\n        print(év, end=' ')"
        },
        {
         "t": "p",
         "s": "Az 1900 **nem** szökőév: osztható 100-zal, de 400-zal nem."
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           1848,
           1852,
           1896
          ],
          "nem": [
           1900,
           1850
          ],
          "sor": 1
         }
        ]
       }
      },
      {
       "f": "Írj eljárást kiír(lista) néven, amely a lista szótárait „név (év): teljesítmény” alakban írja ki, soronként egyet!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "def kiír(lista):\n    for e in lista:\n        print(e['név'] + ' (' + str(e['év']) + '): ' + e['teljesítmény'])\n\nkiír([{'név': 'Polgár Judit', 'év': 2002, 'teljesítmény': 'legyőzi Kaszparovot'}])"
        }
       ],
       "e": {
        "ny": "py",
        "k": "def kiír(lista):\n    ",
        "t": [
         {
          "ki": [
           "Anna (1999): úszás",
           "Béla (2005): sakk"
          ],
          "hiv": "kiír([{'név': 'Anna', 'év': 1999, 'teljesítmény': 'úszás'}, {'név': 'Béla', 'év': 2005, 'teljesítmény': 'sakk'}])"
         }
        ],
        "n": "Az eljárást a gép hívja meg egy próbalistával."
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
      },
      {
       "t": "v",
       "k": "Mikor fut le a for ciklus else ága?",
       "v": [
        "ha nem volt break",
        "ha volt break",
        "mindig",
        "soha"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért hibás az `if hely:` a keresés után?",
       "v": [
        "a 0. hely hamisnak számít",
        "mert lassú",
        "mert a hely szöveg",
        "mert hiányzik az else"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Melyik változtatható meg helyben?",
       "v": [
        "a lista",
        "a szöveg",
        "mindkettő",
        "egyik sem"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "rövidzár-kiértékelés",
       "m": "az and jobb oldala nem fut le, ha a bal oldal hamis"
      },
      {
       "f": "szekvencia",
       "m": "egymás után végrehajtott utasítások sorozata"
      },
      {
       "f": "eljárás",
       "m": "visszatérési érték nélküli, önálló programrész"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai (1. rész)",
       "z": {
        "u": "11/programok/01_lecke.zip",
        "n": "01_lecke.zip",
        "m": 1595
       },
       "l": [
        {
         "u": "11/programok/01_lecke/01_01_iden_is_lesz_programozas.py",
         "n": "01_01_iden_is_lesz_programozas.py",
         "m": 94
        },
        {
         "u": "11/programok/01_lecke/01_02_iden_is_lesz_programozas.py",
         "n": "01_02_iden_is_lesz_programozas.py",
         "m": 296
        },
        {
         "u": "11/programok/01_lecke/01_03_cicakutya.py",
         "n": "01_03_cicakutya.py",
         "m": 239
        },
        {
         "u": "11/programok/01_lecke/01_04_cincin.py",
         "n": "01_04_cincin.py",
         "m": 217
        },
        {
         "u": "11/programok/01_lecke/01_05_harminceves_haboru.py",
         "n": "01_05_harminceves_haboru.py",
         "m": 440
        }
       ]
      },
      {
       "c": "A könyv programjai (2. rész)",
       "z": {
        "u": "11/programok/02_lecke.zip",
        "n": "02_lecke.zip",
        "m": 2931
       },
       "l": [
        {
         "u": "11/programok/02_lecke/02_01_ferenc_jozsef_szokoev.py",
         "n": "02_01_ferenc_jozsef_szokoev.py",
         "m": 178
        },
        {
         "u": "11/programok/02_lecke/02_02_lista_es_karakterlanc.py",
         "n": "02_02_lista_es_karakterlanc.py",
         "m": 262
        },
        {
         "u": "11/programok/02_lecke/02_03_malacok.py",
         "n": "02_03_malacok.py",
         "m": 333
        },
        {
         "u": "11/programok/02_lecke/02_04_debora.py",
         "n": "02_04_debora.py",
         "m": 323
        },
        {
         "u": "11/programok/02_lecke/02_05_kedvencek.py",
         "n": "02_05_kedvencek.py",
         "m": 620
        },
        {
         "u": "11/programok/02_lecke/02_06_kedvencek2.py",
         "n": "02_06_kedvencek2.py",
         "m": 1063
        },
        {
         "u": "11/programok/02_lecke/02_07_kedvencek3.py",
         "n": "02_07_kedvencek3.py",
         "m": 1182
        }
       ]
      },
      {
       "c": "Programelemző gyakorlatok: értsd meg, aztán alakítsd át",
       "z": {
        "u": "11/programok/programelemzo_gyakorlatok.zip",
        "n": "programelemzo_gyakorlatok.zip",
        "m": 29155
       },
       "l": [
        {
         "u": "11/programok/programelemzo_gyakorlatok/algoritmus_atkodolas.py",
         "n": "algoritmus_atkodolas.py",
         "m": 2319
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/aruhazak_bevetelei.txt",
         "n": "aruhazak_bevetelei.txt",
         "m": 191
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/aruhazakbevetelei.py",
         "n": "aruhazakbevetelei.py",
         "m": 821
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/atlagbol_osztalyzat.py",
         "n": "atlagbol_osztalyzat.py",
         "m": 824
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/atlagfelett.py",
         "n": "atlagfelett.py",
         "m": 713
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/belepes.py",
         "n": "belepes.py",
         "m": 932
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/bevetelek.py",
         "n": "bevetelek.py",
         "m": 572
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/bevetelek.txt",
         "n": "bevetelek.txt",
         "m": 98
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/csoportositas.py",
         "n": "csoportositas.py",
         "m": 831
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/dechexatalakitas.py",
         "n": "dechexatalakitas.py",
         "m": 787
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/dontosok.py",
         "n": "dontosok.py",
         "m": 782
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/egyszerurendezes.py",
         "n": "egyszerurendezes.py",
         "m": 498
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/eredmenyek_1.txt",
         "n": "eredmenyek_1.txt",
         "m": 390
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/eredmenyek_2.txt",
         "n": "eredmenyek_2.txt",
         "m": 373
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/eredmenyekolvasasa.py",
         "n": "eredmenyekolvasasa.py",
         "m": 588
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/fuggvenyekadatok.py",
         "n": "fuggvenyekadatok.py",
         "m": 912
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/gombok.py",
         "n": "gombok.py",
         "m": 1186
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/havi_bevetel_kiadas.txt",
         "n": "havi_bevetel_kiadas.txt",
         "m": 473
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/havi_bevetelek.txt",
         "n": "havi_bevetelek.txt",
         "m": 263
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/kapcsolatok.py",
         "n": "kapcsolatok.py",
         "m": 902
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/ketaruhaz.py",
         "n": "ketaruhaz.py",
         "m": 1143
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/kozoslista.py",
         "n": "kozoslista.py",
         "m": 1216
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/legnagyobbvasarlas.py",
         "n": "legnagyobbvasarlas.py",
         "m": 684
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/lezaras.py",
         "n": "lezaras.py",
         "m": 995
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/lezaras_2.py",
         "n": "lezaras_2.py",
         "m": 1190
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/lottoszamok.py",
         "n": "lottoszamok.py",
         "m": 872
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/magyar.py",
         "n": "magyar.py",
         "m": 135
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/matek_jegyek.txt",
         "n": "matek_jegyek.txt",
         "m": 559
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/matek_jegyek_1.txt",
         "n": "matek_jegyek_1.txt",
         "m": 559
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/menu11.py",
         "n": "menu11.py",
         "m": 879
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/mukodoaruhazak.py",
         "n": "mukodoaruhazak.py",
         "m": 814
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/naploellenorzes.py",
         "n": "naploellenorzes.py",
         "m": 885
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/nettobrutto.py",
         "n": "nettobrutto.py",
         "m": 788
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/nevek.py",
         "n": "nevek.py",
         "m": 2532
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/nevesprogram.py",
         "n": "nevesprogram.py",
         "m": 1011
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/nocsokken.py",
         "n": "nocsokken.py",
         "m": 819
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/nyereseg.py",
         "n": "nyereseg.py",
         "m": 1157
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/szamologep.py",
         "n": "szamologep.py",
         "m": 589
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/szorzotabla.py",
         "n": "szorzotabla.py",
         "m": 425
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/szotarakrendezese.py",
         "n": "szotarakrendezese.py",
         "m": 940
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/tanulok.py",
         "n": "tanulok.py",
         "m": 669
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/tanulok.txt",
         "n": "tanulok.txt",
         "m": 355
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/tanulokkora.py",
         "n": "tanulokkora.py",
         "m": 879
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/telefonkonyv.py",
         "n": "telefonkonyv.py",
         "m": 709
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/telefonkonyv.txt",
         "n": "telefonkonyv.txt",
         "m": 623
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/tobbnyelvuen.py",
         "n": "tobbnyelvuen.py",
         "m": 388
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/valogatas.py",
         "n": "valogatas.py",
         "m": 890
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/vasarlasok.txt",
         "n": "vasarlasok.txt",
         "m": 1021
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/vasarlasok_1.txt",
         "n": "vasarlasok_1.txt",
         "m": 1024
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/vasarlok_a.txt",
         "n": "vasarlok_a.txt",
         "m": 229
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/vasarlok_b.txt",
         "n": "vasarlok_b.txt",
         "m": 256
        },
        {
         "u": "11/programok/programelemzo_gyakorlatok/versenyeredmenyek.py",
         "n": "versenyeredmenyek.py",
         "m": 742
        }
       ]
      }
     ]
    },
    {
     "id": "problmamegoldsspecifikcikerettanterv",
     "cim": "Problémamegoldás: specifikációtól a tesztig",
     "o": "kerettanterv",
     "cel": [
      "pontosan leírod a feladatot, mielőtt programot írnál",
      "részekre bontasz, tesztelsz, és hatékonyságot mérsz"
     ],
     "b": [
      {
       "t": "h",
       "s": "1. Specifikáció: mi a bemenet, mi az eredmény?"
      },
      {
       "t": "p",
       "s": "„Számold ki a buszjegy árát!” Ez így kevés. Pontosan:"
      },
      {
       "t": "tab",
       "s": [
        [
         "Rész",
         "Tartalma"
        ],
        [
         "bemenet",
         "életkor (egész, 0–120), távolság km-ben (tört, legalább 0)"
        ],
        [
         "eredmény",
         "fizetendő forint, egész"
        ],
        [
         "szabályok",
         "6 év alatt és 65 év felett ingyenes; diák (6–18) fél ár; 40 Ft/km"
        ],
        [
         "szélsőségek",
         "pontosan 6, 18, 65 éves; 0 km"
        ]
       ]
      },
      {
       "t": "h",
       "s": "2. Lépésenkénti finomítás"
      },
      {
       "t": "p",
       "s": "Felülről lefelé: a nagy feladatot addig bontod, amíg minden rész egy-két sor."
      },
      {
       "t": "ol",
       "s": [
        "adatok beolvasása → fájl megnyitása, sorok darabolása, számmá alakítás",
        "feldolgozás → fajonként összegzés, átlag",
        "eredmény kiírása → igazítás, mértékegység"
       ]
      },
      {
       "t": "p",
       "s": "**Alulról felfelé:** előbb kis, kipróbált függvényeket írsz, és azokból építed a nagyot. A gyakorlatban a kettőt keverjük."
      },
      {
       "t": "h",
       "s": "3. Teszt: rossz bemenettel is"
      },
      {
       "t": "tab",
       "s": [
        [
         "Teszt",
         "Mit próbálsz?"
        ],
        [
         "szokásos",
         "átlagos adat"
        ],
        [
         "határ",
         "pont a szabály szélén: 6, 18, 65"
        ],
        [
         "üres",
         "nulla elemű lista, üres fájl"
        ],
        [
         "hibás",
         "betű szám helyett"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Python `assert`: csendben marad, ha igaz, megáll, ha nem."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "def ár(kor, km):\n    if kor < 6 or kor > 65:\n        return 0\n    if kor <= 18:\n        return round(km * 20)\n    return round(km * 40)\n\nassert ár(5, 10) == 0\nassert ár(6, 10) == 200\nassert ár(18, 10) == 200\nassert ár(19, 10) == 400\nassert ár(66, 10) == 0\nprint('Minden teszt sikeres.')"
      },
      {
       "t": "h",
       "s": "4. Hatékonyság: hány lépés?"
      },
      {
       "t": "p",
       "s": "1000 rendezett névből keresel egyet. **Sorban haladva** legrosszabb esetben 1000 lépés. **Felezéssel** (mindig a középsőt nézed, és eldobod a rossz felet) csak 10!"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "def felezéses(lista, mit):\n    bal, jobb, lépés = 0, len(lista) - 1, 0\n    while bal <= jobb:\n        lépés += 1\n        közép = (bal + jobb) // 2\n        if lista[közép] == mit:\n            return közép, lépés\n        if lista[közép] < mit:\n            bal = közép + 1\n        else:\n            jobb = közép - 1\n    return None, lépés\n\nszámok = list(range(0, 2000, 2))\nprint(felezéses(számok, 1998))\nprint(felezéses(számok, 7))"
      },
      {
       "t": "tab",
       "s": [
        [
         "Elemszám",
         "Sorban",
         "Felezéssel",
         "Cserés rendezés"
        ],
        [
         "10",
         "10",
         "4",
         "45"
        ],
        [
         "1000",
         "1000",
         "10",
         "499 500"
        ],
        [
         "1 000 000",
         "1 000 000",
         "20",
         "kb. 500 milliárd"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Ezért nem mindegy, melyik algoritmust választod nagy adatnál."
      },
      {
       "t": "h",
       "s": "5. Hibakeresés"
      },
      {
       "t": "ul",
       "s": [
        "**Szintaktikai hiba:** el sem indul. Az üzenet sorszámánál vagy a fölötte lévő sornál keresd!",
        "**Futási hiba:** közben megáll (0-val osztás, nem létező index).",
        "**Logikai hiba:** lefut, de rosszat ír ki. Ez a legnehezebb: írasd ki a változókat közben `print`-tel."
       ]
      }
     ],
     "gy": [
      {
       "f": "Írd meg a jegy(pont) függvényt! 0–100 pont: 85-től 5, 70-től 4, 55-től 3, 40-től 2, alatta 1. Hibás pontszámra (0 alatt, 100 felett) None-t adjon!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "def jegy(pont):\n    if pont < 0 or pont > 100:\n        return None\n    if pont >= 85:\n        return 5\n    if pont >= 70:\n        return 4\n    if pont >= 55:\n        return 3\n    if pont >= 40:\n        return 2\n    return 1"
        }
       ],
       "e": {
        "ny": "py",
        "k": "def jegy(pont):\n    ",
        "t": [
         {
          "ki": [
           5,
           4,
           4,
           3,
           3,
           2,
           2,
           1
          ],
          "hiv": "print(jegy(85), jegy(84), jegy(70), jegy(69), jegy(55), jegy(54), jegy(40), jegy(39))",
          "sor": 1
         },
         {
          "ki": [
           "None None"
          ],
          "hiv": "print(jegy(-1), jegy(101))"
         },
         {
          "ki": [
           1,
           5
          ],
          "hiv": "print(jegy(0), jegy(100))",
          "sor": 1
         }
        ]
       }
      },
      {
       "f": "Írj átlag(lista) függvényt, amely üres listára 0-t ad, és nem áll le hibával!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "def átlag(lista):\n    if len(lista) == 0:\n        return 0\n    return sum(lista) / len(lista)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "def átlag(lista):\n    ",
        "t": [
         {
          "ki": [
           4.5
          ],
          "hiv": "print(átlag([4, 5]))"
         },
         {
          "ki": [
           0
          ],
          "hiv": "print(átlag([]))"
         }
        ]
       }
      },
      {
       "f": "Milyen teszteket írnál a jegy() függvényhez? Legalább hét kell.",
       "m": [
        {
         "t": "p",
         "s": "A határok: 39 és 40, 54 és 55, 69 és 70, 84 és 85. A szélek: 0 és 100. Hibás: −1 és 101. Ha csak 50-nel próbálod, a `>` és `>=` elcserélését sosem veszed észre."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi a specifikáció első kérdése?",
       "v": [
        "mi a bemenet és mi az elvárt eredmény",
        "melyik nyelven írjam",
        "hány soros lesz",
        "milyen színű legyen"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Lefut a program, de rossz átlagot ír ki. Milyen hiba ez?",
       "v": [
        "logikai",
        "szintaktikai",
        "futási",
        "hardver"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Felezéssel 1000 elem között legfeljebb hány lépés kell?",
       "v": [
        "10"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mikor használható a felezéses keresés?",
       "v": [
        "ha a lista rendezett",
        "mindig",
        "ha rövid a lista",
        "csak szövegekre"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "lépésenkénti finomítás",
       "m": "a feladat fokozatos bontása egyre kisebb részekre"
      },
      {
       "f": "tesztelés",
       "m": "a program kipróbálása ismert eredményű, határeseteket is tartalmazó adatokkal"
      },
      {
       "f": "felezéses keresés",
       "m": "rendezett listában a középső elemmel összehasonlító, mindig a felét elhagyó keresés"
      }
     ]
    },
    {
     "id": "fagyoshajnaloktzkrdsegyl160",
     "cim": "Fagyos hajnalok: tíz kérdés egy listáról",
     "o": "160",
     "cel": [
      "minden kérdésnél felismered a típusalgoritmust",
      "tudod, mikor elég a rövid alak"
     ],
     "b": [
      {
       "t": "p",
       "s": "Tíz egymás utáni hajnal hőmérséklete:"
      },
      {
       "t": "kod",
       "ny": "python",
       "s": "hőmérsékletek = [7, 5, -2, 0, -4, 3, 3, 3, 4, 4]"
      },
      {
       "t": "tab",
       "s": [
        [
         "Kérdés",
         "Algoritmus",
         "Rövid alak?"
        ],
        [
         "1. Hány fok volt a legmelegebb hajnalon?",
         "maximum",
         "`max(h)`"
        ],
        [
         "2. Volt-e fagy (0 alatt)?",
         "eldöntés",
         "`min(h) < 0`"
        ],
        [
         "3. Mértek-e 3 fokot?",
         "eldöntés",
         "`3 in h`"
        ],
        [
         "4. Hány nullafokos hajnal volt?",
         "megszámolás",
         "`h.count(0)`"
        ],
        [
         "5. Mikor volt először 0 fok?",
         "keresés",
         "`h.index(0) + 1`"
        ],
        [
         "6. Mikor volt először fagy?",
         "keresés",
         "nincs"
        ],
        [
         "7. Mikor volt utoljára fagy?",
         "keresés hátulról",
         "nincs"
        ],
        [
         "8. Hányszor fagyott?",
         "megszámolás",
         "nincs"
        ],
        [
         "9. Volt-e két egyforma egymás után?",
         "eldöntés párokon",
         "nincs"
        ],
        [
         "10. Mikor volt először melegebb, mint előző nap?",
         "keresés párokon",
         "nincs"
        ]
       ]
      },
      {
       "t": "tipp",
       "s": "„Mikor fagyott?” a **nulla alattit** jelenti. A 0 fok határeset: a feladatban mindig tisztázd, beleszámít-e!"
      },
      {
       "t": "h",
       "s": "Szomszédos elemek"
      },
      {
       "t": "p",
       "s": "A 9. és 10. kérdésnél két egymás utáni elemet hasonlítasz. Az index ezért **1-ről** indul, és a `h[i - 1]`-et nézed:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "h = [7, 5, -2, 0]\nfor i in range(1, len(h)):\n    print(h[i - 1], '→', h[i], 'változás:', h[i] - h[i - 1])"
      },
      {
       "t": "hiba",
       "s": "Ha 0-ról indulsz, a `h[-1]` a **legutolsó** elem! Nem kapsz hibaüzenetet, csak rossz eredményt."
      }
     ],
     "gy": [
      {
       "f": "Hányadik hajnalon volt először fagy? (6. kérdés) Csak a sorszámot írd ki!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "h = [7, 5, -2, 0, -4, 3, 3, 3, 4, 4]\ni = 0\nwhile i < len(h) and h[i] >= 0:\n    i += 1\nif i < len(h):\n    print(i + 1)\nelse:\n    print('Nem volt fagy.')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "h = [7, 5, -2, 0, -4, 3, 3, 3, 4, 4]\n",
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
       "f": "Hányadik hajnalon volt utoljára fagy? (7. kérdés) Hátulról keress!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "h = [7, 5, -2, 0, -4, 3, 3, 3, 4, 4]\ni = len(h) - 1\nwhile i >= 0 and h[i] >= 0:\n    i -= 1\nprint(i + 1)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "h = [7, 5, -2, 0, -4, 3, 3, 3, 4, 4]\n",
        "t": [
         {
          "ki": [
           5
          ]
         }
        ]
       }
      },
      {
       "f": "Hányszor fagyott hajnalban? (8. kérdés)",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "h = [7, 5, -2, 0, -4, 3, 3, 3, 4, 4]\ndb = 0\nfor x in h:\n    if x < 0:\n        db += 1\nprint(db)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "h = [7, 5, -2, 0, -4, 3, 3, 3, 4, 4]\n",
        "t": [
         {
          "ki": [
           2
          ]
         }
        ]
       }
      },
      {
       "f": "Volt-e két egymás utáni egyforma hajnal? (9. kérdés) Írd ki: van vagy nincs!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "h = [7, 5, -2, 0, -4, 3, 3, 3, 4, 4]\ni = 1\nwhile i < len(h) and h[i] != h[i - 1]:\n    i += 1\nif i < len(h):\n    print('van')\nelse:\n    print('nincs')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "h = [7, 5, -2, 0, -4, 3, 3, 3, 4, 4]\n",
        "t": [
         {
          "ki": [
           "van"
          ],
          "nem": [
           "nincs"
          ]
         }
        ]
       }
      },
      {
       "f": "Hányadik hajnalon volt először melegebb, mint az előzőn? (10. kérdés)",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "h = [7, 5, -2, 0, -4, 3, 3, 3, 4, 4]\ni = 1\nwhile i < len(h) and h[i] <= h[i - 1]:\n    i += 1\nprint(i + 1)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "h = [7, 5, -2, 0, -4, 3, 3, 3, 4, 4]\n",
        "t": [
         {
          "ki": [
           4
          ]
         }
        ]
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Miért nincs rövid alak a „Hányszor fagyott?” kérdésre?",
       "v": [
        "mert feltétel van, nem egy konkrét érték",
        "mert negatív számok vannak",
        "mert rövid a lista",
        "van, a sum()"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad h[-1]?",
       "v": [
        "az utolsó elemet",
        "hibát",
        "az első elemet",
        "nullát"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Szomszédos elemek vizsgálatánál honnan indul az index?",
       "v": [
        "1-ről",
        "0-ról",
        "−1-ről",
        "a lista hosszáról"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "szomszédos elemek vizsgálata",
       "m": "a lista h[i] és h[i-1] elemének összevetése"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai",
       "z": {
        "u": "11/programok/03_lecke.zip",
        "n": "03_lecke.zip",
        "m": 5989
       },
       "l": [
        {
         "u": "11/programok/03_lecke/03_01_ev_hossza.py",
         "n": "03_01_ev_hossza.py",
         "m": 291
        },
        {
         "u": "11/programok/03_lecke/03_02_van28.py",
         "n": "03_02_van28.py",
         "m": 1549
        },
        {
         "u": "11/programok/03_lecke/03_03_hanyadik_a_28.py",
         "n": "03_03_hanyadik_a_28.py",
         "m": 740
        },
        {
         "u": "11/programok/03_lecke/03_04_kereses.py",
         "n": "03_04_kereses.py",
         "m": 1250
        },
        {
         "u": "11/programok/03_lecke/03_05_hany_30.py",
         "n": "03_05_hany_30.py",
         "m": 341
        },
        {
         "u": "11/programok/03_lecke/03_06_min.py",
         "n": "03_06_min.py",
         "m": 403
        },
        {
         "u": "11/programok/03_lecke/03_07_kerdes01.py",
         "n": "03_07_kerdes01.py",
         "m": 185
        },
        {
         "u": "11/programok/03_lecke/03_08_kerdes02.py",
         "n": "03_08_kerdes02.py",
         "m": 293
        },
        {
         "u": "11/programok/03_lecke/03_09_kerdes03.py",
         "n": "03_09_kerdes03.py",
         "m": 192
        },
        {
         "u": "11/programok/03_lecke/03_10_kerdes04.py",
         "n": "03_10_kerdes04.py",
         "m": 173
        },
        {
         "u": "11/programok/03_lecke/03_11_kerdes05.py",
         "n": "03_11_kerdes05.py",
         "m": 220
        },
        {
         "u": "11/programok/03_lecke/03_12_kerdes06.py",
         "n": "03_12_kerdes06.py",
         "m": 568
        },
        {
         "u": "11/programok/03_lecke/03_13_kerdes07.py",
         "n": "03_13_kerdes07.py",
         "m": 556
        },
        {
         "u": "11/programok/03_lecke/03_14_kerdes08.py",
         "n": "03_14_kerdes08.py",
         "m": 291
        },
        {
         "u": "11/programok/03_lecke/03_15_kerdes09.py",
         "n": "03_15_kerdes09.py",
         "m": 519
        },
        {
         "u": "11/programok/03_lecke/03_16_kerdes10.py",
         "n": "03_16_kerdes10.py",
         "m": 564
        }
       ]
      }
     ]
    },
    {
     "id": "2dlistkssztrakelemzse161-166",
     "cim": "2D-listák és szótárak elemzése",
     "o": "161–166",
     "cel": [
      "soronként és oszloponként összesítesz",
      "szótárlistában keresel, átlagolsz feltétellel",
      "szótárban nevekhez rendelsz adatot, és párhuzamosan több összeget gyűjtesz"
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
      },
      {
       "t": "h",
       "s": "Mikor melyik szerkezet?"
      },
      {
       "t": "tab",
       "s": [
        [
         "Adat",
         "Szerkezet",
         "Elem"
        ],
        [
         "négy hét, hetente öt szám",
         "lista listában",
         "`t[1][3]`: a 2. hét csütörtöke"
        ],
        [
         "nap → darab",
         "egy szótár",
         "`oltás['kedd']`"
        ],
        [
         "hegycsúcsok sok tulajdonsággal",
         "szótárak listája",
         "`csúcsok[0]['magasság']`"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A `t[1][3]`-ban előbb a **sor**, aztán az **oszlop** áll, mindkettő 0-tól számozva."
      },
      {
       "t": "h",
       "s": "A legkisebb helye szótárban"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "oltások = {'hétfő': 8, 'kedd': 14, 'szerda': 2, 'csütörtök': 3, 'péntek': 13}\nlegkevesebb = None\nfor nap in oltások:\n    if legkevesebb is None or oltások[nap] < oltások[legkevesebb]:\n        legkevesebb = nap\nprint(legkevesebb, oltások[legkevesebb])"
      },
      {
       "t": "p",
       "s": "A **kulcsot** jegyezzük meg, abból az érték is megvan. Fordítva nehezebb volna."
      },
      {
       "t": "hiba",
       "s": "Kezdőértéknek ne írj 100000-et, ha nem muszáj! Egyszer jön egy nagyobb szám, és rossz lesz az eredmény. A None vagy az első elem mindig jó."
      },
      {
       "t": "h",
       "s": "Választható lehetőségek kigyűjtése"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "csúcsok = [('Kékes', 'Mátra', 1014), ('Szilvási-kő', 'Bükk-vidék', 961), ('Galya-tető', 'Mátra', 964)]\nhegységek = []\nfor név, hegység, m in csúcsok:\n    if hegység not in hegységek:\n        hegységek.append(hegység)\nprint('Választható:', ', '.join(hegységek))"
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
      },
      {
       "f": "Hány kutyát oltottak be a héten, és hány napon volt legalább 10 oltás? A két számot írd ki!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "oltások = {'hétfő': 8, 'kedd': 14, 'szerda': 2, 'csütörtök': 3, 'péntek': 13}\nösszes = 0\nsok = 0\nfor szám in oltások.values():\n    összes += szám\n    if szám >= 10:\n        sok += 1\nprint(összes, sok)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "oltások = {'hétfő': 8, 'kedd': 14, 'szerda': 2, 'csütörtök': 3, 'péntek': 13}\n",
        "t": [
         {
          "ki": [
           40,
           2
          ],
          "sor": 1
         }
        ]
       }
      },
      {
       "f": "Számold ki naponként (oszloponként) az összes hiányzást, és írd ki listaként!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "h = [[3, 4, 0, 0, 1], [0, 3, 1, 0, 2], [0, 0, 0, 0, 0], [1, 0, 0, 0, 0]]\nnapi = [0, 0, 0, 0, 0]\nfor hét in h:\n    for i in range(5):\n        napi[i] += hét[i]\nprint(napi)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "h = [[3, 4, 0, 0, 1], [0, 3, 1, 0, 2], [0, 0, 0, 0, 0], [1, 0, 0, 0, 0]]\n",
        "t": [
         {
          "ki": [
           4,
           7,
           1,
           0,
           3
          ],
          "sor": 1
         }
        ]
       }
      },
      {
       "f": "Kérj be egy hegységet, és írd ki a legmagasabb csúcsát! Ha nincs ilyen hegység, írd ki: nincs",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "csúcsok = [\n    {'név': 'Kékes', 'hegység': 'Mátra', 'magasság': 1014},\n    {'név': 'Hidas-bérc', 'hegység': 'Mátra', 'magasság': 971},\n    {'név': 'Szilvási-kő', 'hegység': 'Bükk-vidék', 'magasság': 961},\n    {'név': 'Istállós-kő', 'hegység': 'Bükk-vidék', 'magasság': 958}]\nmelyik = input('Hegység: ')\nlegjobb = None\nfor cs in csúcsok:\n    if cs['hegység'] == melyik:\n        if legjobb is None or cs['magasság'] > legjobb['magasság']:\n            legjobb = cs\nif legjobb is None:\n    print('nincs')\nelse:\n    print(legjobb['név'])"
        }
       ],
       "e": {
        "ny": "py",
        "k": "csúcsok = [\n    {'név': 'Kékes', 'hegység': 'Mátra', 'magasság': 1014},\n    {'név': 'Hidas-bérc', 'hegység': 'Mátra', 'magasság': 971},\n    {'név': 'Szilvási-kő', 'hegység': 'Bükk-vidék', 'magasság': 961},\n    {'név': 'Istállós-kő', 'hegység': 'Bükk-vidék', 'magasság': 958}]\n",
        "t": [
         {
          "be": [
           "Mátra"
          ],
          "ki": [
           "Kékes"
          ],
          "nem": [
           "Hidas",
           "Szilvási"
          ]
         },
         {
          "be": [
           "Bükk-vidék"
          ],
          "ki": [
           "Szilvási-kő"
          ],
          "nem": [
           "Istállós",
           "Kékes"
          ]
         },
         {
          "be": [
           "Bakony"
          ],
          "ki": [
           "nincs"
          ]
         }
        ]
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
      },
      {
       "t": "v",
       "k": "Mi a t[2][0] egy hetek × napok táblában?",
       "v": [
        "a harmadik hét hétfője",
        "a második hét keddje",
        "az első hét szerdája",
        "hiba"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért a kulcsot érdemes megjegyezni a szótár legkisebb eleménél?",
       "v": [
        "abból az érték is lekérdezhető",
        "rövidebb",
        "az érték nem tárolható",
        "gyorsabb kiírni"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "szótárlista",
       "m": "szótárakból álló lista, minden elem egy objektum leírása"
      },
      {
       "f": "kétdimenziós lista",
       "m": "listákból álló lista, sorokkal és oszlopokkal"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai",
       "z": {
        "u": "11/programok/04_lecke.zip",
        "n": "04_lecke.zip",
        "m": 5760
       },
       "l": [
        {
         "u": "11/programok/04_lecke/04_01_hanyhianyzas.py",
         "n": "04_01_hanyhianyzas.py",
         "m": 610
        },
        {
         "u": "11/programok/04_lecke/04_02_hianyzasmentes_het.py",
         "n": "04_02_hianyzasmentes_het.py",
         "m": 629
        },
        {
         "u": "11/programok/04_lecke/04_03_otnel_kevesebb.py",
         "n": "04_03_otnel_kevesebb.py",
         "m": 663
        },
        {
         "u": "11/programok/04_lecke/04_04_meyik_heten_legtobb_hianyzas.py",
         "n": "04_04_meyik_heten_legtobb_hianyzas.py",
         "m": 411
        },
        {
         "u": "11/programok/04_lecke/04_05_melyik_heten_egyetlen_hianyzas.py",
         "n": "04_05_melyik_heten_egyetlen_hianyzas.py",
         "m": 364
        },
        {
         "u": "11/programok/04_lecke/04_06_hetfo_kedd.py",
         "n": "04_06_hetfo_kedd.py",
         "m": 525
        },
        {
         "u": "11/programok/04_lecke/04_07_hany_kutya_a_heten.py",
         "n": "04_07_hany_kutya_a_heten.py",
         "m": 274
        },
        {
         "u": "11/programok/04_lecke/04_07_hany_kuyta_a_heten.py",
         "n": "04_07_hany_kuyta_a_heten.py",
         "m": 274
        },
        {
         "u": "11/programok/04_lecke/04_08_legalabb_tiz.py",
         "n": "04_08_legalabb_tiz.py",
         "m": 314
        },
        {
         "u": "11/programok/04_lecke/04_09_legkevesebb.py",
         "n": "04_09_legkevesebb.py",
         "m": 431
        },
        {
         "u": "11/programok/04_lecke/04_10_bukk_csucsai.py",
         "n": "04_10_bukk_csucsai.py",
         "m": 790
        },
        {
         "u": "11/programok/04_lecke/04_11_matra_atlag.py",
         "n": "04_11_matra_atlag.py",
         "m": 978
        },
        {
         "u": "11/programok/04_lecke/04_12_bukk_legmagasabb.py",
         "n": "04_12_bukk_legmagasabb.py",
         "m": 937
        },
        {
         "u": "11/programok/04_lecke/04_13_ezernel_tobb.py",
         "n": "04_13_ezernel_tobb.py",
         "m": 773
        }
       ]
      }
     ]
    },
    {
     "id": "fjlkezels167-172",
     "cim": "Fájlkezelés",
     "o": "167–172",
     "cel": [
      "szövegfájlt olvasol be és dolgozol fel",
      "fájlba írsz",
      "többféleképpen olvasol, és tudod, mi a karakterkódolás"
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
      },
      {
       "t": "h",
       "s": "Szövegfájl vagy bináris?"
      },
      {
       "t": "p",
       "s": "**Szövegfájl:** Jegyzettömbbel is olvasható: .txt, .csv, .html, .py. **Bináris:** minden más: .docx, .jpg, .mp3, .exe. A Word-dokumentum nem szövegfájl, hiába van benne szöveg."
      },
      {
       "t": "h",
       "s": "A láthatatlan sorvége"
      },
      {
       "t": "p",
       "s": "Windowson két karakter (CR + LF), Linuxon és macOS-en egy (LF). Ezért ír ki a program üres sorokat, ha csak `print(sor)`-t használsz: a fájlé is új sor, a print-é is. A `strip()` mindkettőt leszedi."
      },
      {
       "t": "h",
       "s": "Négy olvasási mód"
      },
      {
       "t": "tab",
       "s": [
        [
         "Kód",
         "Mit kapsz?"
        ],
        [
         "`for sor in f:`",
         "soronként, kevés memóriával"
        ],
        [
         "`f.readlines()`",
         "lista, a sorok végén ott a sorvége jel"
        ],
        [
         "`f.read()`",
         "egyetlen szöveg"
        ],
        [
         "`f.read(1)`",
         "egy karakter; üres szöveg, ha elfogyott"
        ]
       ]
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "with open('allatok.txt') as f:\n    sorok = f.readlines()\nprint(len(sorok), repr(sorok[0]))"
      },
      {
       "t": "h",
       "s": "with nélkül"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "f = open('allatok.txt')\nelső = f.readline()\nf.close()\nprint(első.strip())"
      },
      {
       "t": "p",
       "s": "Ha írsz, és kimarad a `close()`, az adat **elveszhet**. A `with` ezt elintézi helyetted."
      },
      {
       "t": "h",
       "s": "Ékezetek és az UTF-8"
      },
      {
       "t": "p",
       "s": "A gép a betűket számként tárolja. Ha UTF-8-cal írt fájlt más kódolással olvasol, az „á” helyén „Ã¡” áll. Megoldás: `encoding='utf-8'` olvasáskor **és** íráskor is."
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
      },
      {
       "f": "Írd ki a kedvencek.txt fájlba csak a kutyák nevét, soronként egyet!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "with open('allatok.txt') as be:\n    with open('kedvencek.txt', 'w') as ki:\n        for sor in be:\n            név, faj, kor = sor.strip().split()\n            if faj == 'kutya':\n                print(név, file=ki)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           "[kedvencek.txt",
           "Lakli",
           "Hektor"
          ],
          "nem": [
           "Totyak"
          ]
         }
        ],
        "n": "A célfájl neve kedvencek.txt legyen!"
       }
      },
      {
       "f": "Számold meg, hány betűből áll összesen az állatok neve az allatok.txt-ben!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "összes = 0\nwith open('allatok.txt') as f:\n    for sor in f:\n        összes += len(sor.split()[0])\nprint(összes)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           90
          ]
         }
        ]
       },
       "fo": [
        {
         "u": "11/programok/05_lecke/allatok.txt",
         "n": "allatok.txt",
         "m": 248
        }
       ]
      },
      {
       "f": "Miért ad hibát a `kor = sor[2]; print(kor + 1)`, ha a sor a split() eredménye?",
       "m": [
        {
         "t": "p",
         "s": "A `sor[2]` szöveg (`'1'`), szöveghez nem adható szám: TypeError. `int(sor[2]) + 1` kell."
        }
       ]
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
      },
      {
       "t": "v",
       "k": "Melyik szövegfájl?",
       "v": [
        ".csv",
        ".docx",
        ".jpg",
        ".mp3"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad vissza a read(1), ha elfogyott a fájl?",
       "v": [
        "üres szöveget",
        "None-t",
        "hibát",
        "nullát"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mitől lesz „Ã¡” az á helyén?",
       "v": [
        "rossz karakterkódolással olvastad",
        "vírusos a fájl",
        "hiányzik a strip",
        "túl nagy a fájl"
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
      },
      {
       "f": "karakterkódolás",
       "m": "szabály arra, melyik karaktert milyen szám jelöli; a mai szabvány az UTF-8"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai",
       "z": {
        "u": "11/programok/05_lecke.zip",
        "n": "05_lecke.zip",
        "m": 2783
       },
       "l": [
        {
         "u": "11/programok/05_lecke/05_01_beolvas_es_kiir.py",
         "n": "05_01_beolvas_es_kiir.py",
         "m": 120
        },
        {
         "u": "11/programok/05_lecke/05_02_beolvas_es_tarol.py",
         "n": "05_02_beolvas_es_tarol.py",
         "m": 209
        },
        {
         "u": "11/programok/05_lecke/05_03beolvas_es_tarol2.py",
         "n": "05_03beolvas_es_tarol2.py",
         "m": 208
        },
        {
         "u": "11/programok/05_lecke/05_04_lista_a_mondatbol.py",
         "n": "05_04_lista_a_mondatbol.py",
         "m": 189
        },
        {
         "u": "11/programok/05_lecke/05_05_beolvas_es_tarol3.py",
         "n": "05_05_beolvas_es_tarol3.py",
         "m": 190
        },
        {
         "u": "11/programok/05_lecke/05_06_allatok_szotarban.py",
         "n": "05_06_allatok_szotarban.py",
         "m": 280
        },
        {
         "u": "11/programok/05_lecke/05_07_legoregebb_allat.py",
         "n": "05_07_legoregebb_allat.py",
         "m": 450
        },
        {
         "u": "11/programok/05_lecke/05_08_legoregebb_irassal.py",
         "n": "05_08_legoregebb_irassal.py",
         "m": 518
        },
        {
         "u": "11/programok/05_lecke/allatok.txt",
         "n": "allatok.txt",
         "m": 248
        }
       ]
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
      "megoldasz egy érettségi jellegű feladatsort",
      "három alakban írod le a másolást, és függvénybe szervezed az átalakítást"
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
      },
      {
       "t": "h",
       "s": "Ugyanaz a másolás háromféleképp"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "szövegek = ['1', '5', '2']\n#1. ciklus\na = []\nfor s in szövegek:\n    a.append(int(s))\n#2. map: a függvényt minden elemre lefuttatja\nb = list(map(int, szövegek))\n#3. listaértelmezés\nc = [int(s) for s in szövegek]\nprint(a, b, c)"
      },
      {
       "t": "p",
       "s": "**Mondatszerűen:** üres lista; ciklus minden elemre: átalakítás, hozzáfűzés; ciklus vége. A kiválogatásnál az átalakítás helyén egy **ha** áll."
      },
      {
       "t": "h",
       "s": "A hozzárendelés lehet saját függvény"
      },
      {
       "t": "p",
       "s": "A farkas elveszi a 3 kg-nál nehezebb libákat, a helyükre 0 kerül:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "def farkas(tömeg):\n    if tömeg > 3:\n        return 0\n    return tömeg\n\nlibák = [2, 5, 3, 4, 1]\nprint(list(map(farkas, libák)))"
      },
      {
       "t": "h",
       "s": "join: listából szöveg"
      },
      {
       "t": "p",
       "s": "A `', '.join(lista)` csak **szövegeket** fűz össze. Számoknál: `', '.join(map(str, számok))`."
      },
      {
       "t": "h",
       "s": "Szótárból kiválogatás"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "előrejelzés = {'hétfő': 19, 'kedd': 23, 'szerda': 26, 'csütörtök': 31, 'péntek': 25}\nhőség = [nap for nap in előrejelzés if előrejelzés[nap] > 25]\nprint(', '.join(hőség))"
      },
      {
       "t": "p",
       "s": "A péntek nincs benne: „meghaladja a 25-öt” azt jelenti, `>`, nem `>=`."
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
       },
       "fo": [
        {
         "u": "11/programok/07_lecke/tura.txt",
         "n": "tura.txt",
         "m": 441
        }
       ]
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
      },
      {
       "f": "A taxis bevételei piculában: 1, 5, 2, 3, 4. Az adó a bevétel 49%-a, egészre kerekítve. Írd ki az adózott bevételek listáját!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "bevételek = [1, 5, 2, 3, 4]\nmarad = []\nfor b in bevételek:\n    adó = round(b * 0.49)\n    marad.append(b - adó)\nprint(marad)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "bevételek = [1, 5, 2, 3, 4]\n",
        "t": [
         {
          "ki": [
           1,
           3,
           1,
           2,
           2
          ],
          "sor": 1
         }
        ]
       }
      },
      {
       "f": "Farkas és róka: a 3 kg-nál nehezebb libák a farkaséi, a többi a rókáé. Írd ki mindkettőnél a darabszámot és az össztömeget!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "libák = [2, 5, 3, 4, 1]\nfarkas, róka = [], []\nfor t in libák:\n    if t > 3:\n        farkas.append(t)\n    else:\n        róka.append(t)\nprint('farkas', len(farkas), sum(farkas))\nprint('róka', len(róka), sum(róka))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "libák = [2, 5, 3, 4, 1]\n",
        "t": [
         {
          "ki": [
           "farkas",
           "2",
           "9",
           "róka",
           "3",
           "6"
          ],
          "sor": 1
         }
        ],
        "n": "Előbb a farkas sora: név, darab, tömeg, aztán a rókáé."
       }
      },
      {
       "f": "A tanyán minden állat megszólal, a fájl sorrendjében. Írd ki a hangjukat vesszővel elválasztva! (A hangok szótára adott.)",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "hangok = {'kacsa': 'háp', 'kutya': 'vaú', 'birka': 'bee', 'kecske': 'mek', 'szarvasmarha': 'mú', 'liba': 'gá', 'malac': 'röf', 'kakas': 'kukurikú', 'macska': 'nyaú'}\nköszönés = []\nwith open('allatok.txt') as f:\n    for sor in f:\n        köszönés.append(hangok[sor.split()[1]])\nprint(', '.join(köszönés))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "hangok = {'kacsa': 'háp', 'kutya': 'vaú', 'birka': 'bee', 'kecske': 'mek', 'szarvasmarha': 'mú', 'liba': 'gá', 'malac': 'röf', 'kakas': 'kukurikú', 'macska': 'nyaú'}\n",
        "t": [
         {
          "ki": [
           "háp, vaú, vaú, bee, mek, mú, gá, röf, röf, röf, kukurikú, nyaú, nyaú, bee, háp"
          ]
         }
        ]
       }
      },
      {
       "f": "Orwell nyomán: „Négy láb jó, két láb rossz!” Írj jó(faj) függvényt, amely a kacsa, liba, kakas esetén hamis, egyébként igaz, és válogasd szét az állatok nevét! Előbb a rosszakat írd ki, aztán a jókat!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "def jó(faj):\n    return faj not in ['kacsa', 'liba', 'kakas']\n\njók, rosszak = [], []\nwith open('allatok.txt') as f:\n    for sor in f:\n        név, faj, kor = sor.split()\n        if jó(faj):\n            jók.append(név)\n        else:\n            rosszak.append(név)\nprint('Rosszak:', ', '.join(rosszak))\nprint('Jók:', ', '.join(jók))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "def jó(faj):\n    \n",
        "t": [
         {
          "ki": [
           "Totyak",
           "Tarajos",
           "Latyak",
           "Lakli",
           "Zokni",
           "Pamacs"
          ],
          "sor": 1
         },
         {
          "ki": [
           "True False"
          ],
          "hiv": "print(jó('kutya'), jó('liba'))"
         }
        ]
       }
      },
      {
       "f": "Távirat! Nagybetűsíts, az ékezetes betűt kettőzd (Á→AA, É→EE, Í→II, Ó→OO, Ú→UU, Ö→OE, Ő→OOE, Ü→UE, Ű→UUE), a vesszőt hagyd el, a mondatvégi jel helyett szóköz és STOP álljon!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "csere = {'Á': 'AA', 'É': 'EE', 'Í': 'II', 'Ó': 'OO', 'Ú': 'UU', 'Ö': 'OE', 'Ő': 'OOE',\n         'Ü': 'UE', 'Ű': 'UUE', ',': '', '.': ' STOP', '!': ' STOP', '?': ' STOP'}\nszöveg = input('Szöveg: ').upper()\ntávirat = ''\nfor b in szöveg:\n    if b in csere:\n        távirat += csere[b]\n    else:\n        távirat += b\nprint(távirat)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "Förgeteg közeledik, elűz bennünket!"
          ],
          "ki": [
           "FOERGETEG KOEZELEDIK ELUUEZ BENNUENKET STOP"
          ]
         },
         {
          "be": [
           "Áá, dehogy!"
          ],
          "ki": [
           "AAAA DEHOGY STOP"
          ]
         }
        ]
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
      },
      {
       "t": "v",
       "k": "Mit csinál a map(int, lista)?",
       "v": [
        "minden elemre lefuttatja az int-et",
        "megszámolja az egészeket",
        "rendezi a listát",
        "térképet rajzol"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért ad hibát: ', '.join([1, 2])?",
       "v": [
        "a join csak szövegeket fűz össze",
        "a lista túl rövid",
        "a vessző tilos",
        "a join nem létezik"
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
      },
      {
       "f": "listaértelmezés",
       "m": "lista előállítása egyetlen kifejezéssel: [f(x) for x in lista if feltétel]"
      },
      {
       "f": "map",
       "m": "a megadott függvényt a sorozat minden elemére lefuttató függvény"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai (1. rész)",
       "z": {
        "u": "11/programok/06_lecke.zip",
        "n": "06_lecke.zip",
        "m": 2481
       },
       "l": [
        {
         "u": "11/programok/06_lecke/06_01_szamma_alakitas.py",
         "n": "06_01_szamma_alakitas.py",
         "m": 561
        },
        {
         "u": "11/programok/06_lecke/06_02_pelda01.py",
         "n": "06_02_pelda01.py",
         "m": 288
        },
        {
         "u": "11/programok/06_lecke/06_03_pelda02.py",
         "n": "06_03_pelda02.py",
         "m": 328
        },
        {
         "u": "11/programok/06_lecke/06_04_pelda03.py",
         "n": "06_04_pelda03.py",
         "m": 534
        },
        {
         "u": "11/programok/06_lecke/06_05_pelda04.py",
         "n": "06_05_pelda04.py",
         "m": 479
        },
        {
         "u": "11/programok/06_lecke/06_06_pelda05.py",
         "n": "06_06_pelda05.py",
         "m": 388
        },
        {
         "u": "11/programok/06_lecke/allatok.txt",
         "n": "allatok.txt",
         "m": 248
        }
       ]
      },
      {
       "c": "A könyv programjai (2. rész)",
       "z": {
        "u": "11/programok/07_lecke.zip",
        "n": "07_lecke.zip",
        "m": 2826
       },
       "l": [
        {
         "u": "11/programok/07_lecke/07_01_szintmeres.py",
         "n": "07_01_szintmeres.py",
         "m": 478
        },
        {
         "u": "11/programok/07_lecke/07_02_szintmeres2.py",
         "n": "07_02_szintmeres2.py",
         "m": 503
        },
        {
         "u": "11/programok/07_lecke/07_03_eszperente.py",
         "n": "07_03_eszperente.py",
         "m": 353
        },
        {
         "u": "11/programok/07_lecke/07_04_eszperente2.py",
         "n": "07_04_eszperente2.py",
         "m": 456
        },
        {
         "u": "11/programok/07_lecke/07_05_kutyamacska.py",
         "n": "07_05_kutyamacska.py",
         "m": 539
        },
        {
         "u": "11/programok/07_lecke/07_06_tojasrakok.py",
         "n": "07_06_tojasrakok.py",
         "m": 464
        },
        {
         "u": "11/programok/07_lecke/allatok.txt",
         "n": "allatok.txt",
         "m": 248
        },
        {
         "u": "11/programok/07_lecke/tura.txt",
         "n": "tura.txt",
         "m": 441
        }
       ]
      },
      {
       "c": "A könyv programjai (3. rész)",
       "z": {
        "u": "11/programok/08_lecke.zip",
        "n": "08_lecke.zip",
        "m": 2792
       },
       "l": [
        {
         "u": "11/programok/08_lecke/08_01_orwell.py",
         "n": "08_01_orwell.py",
         "m": 492
        },
        {
         "u": "11/programok/08_lecke/08_02_orwell2.py",
         "n": "08_02_orwell2.py",
         "m": 787
        },
        {
         "u": "11/programok/08_lecke/08_03_kormanyos.py",
         "n": "08_03_kormanyos.py",
         "m": 714
        },
        {
         "u": "11/programok/08_lecke/08_04_tavirat.py",
         "n": "08_04_tavirat.py",
         "m": 1162
        },
        {
         "u": "11/programok/08_lecke/08_05_tavirat2.py",
         "n": "08_05_tavirat2.py",
         "m": 644
        },
        {
         "u": "11/programok/08_lecke/allatok.txt",
         "n": "allatok.txt",
         "m": 248
        },
        {
         "u": "11/programok/08_lecke/hajonaplo.txt",
         "n": "hajonaplo.txt",
         "m": 56
        }
       ]
      }
     ]
    },
    {
     "id": "mindentbeleatanyateljesf185-189",
     "cim": "Mindent bele: a tanya teljes feladatsora",
     "o": "185–189",
     "cel": [
      "önállóan végigviszel egy összefüggő, érettségi jellegű feladatsort",
      "több adat fajonkénti összesítését is megoldod"
     ],
     "b": [
      {
       "t": "p",
       "s": "Egyetlen fájl (allatok.txt), hét kérdés. Az érettségin is így lesz: előbb a **beolvasás**, aztán kérdésenként egy-egy rész. Mindig írd ki a feladat számát!"
      },
      {
       "t": "h",
       "s": "Beolvasás egyszer, jól"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "állatok = []\nwith open('allatok.txt') as f:\n    for sor in f:\n        s = sor.strip().split()\n        állatok.append({'név': s[0], 'faj': s[1], 'kor': int(s[2])})\nprint('1. feladat:', len(állatok), 'állat')"
      },
      {
       "t": "h",
       "s": "Milyen algoritmus kell?"
      },
      {
       "t": "tab",
       "s": [
        [
         "Kérdés",
         "Algoritmus"
        ],
        [
         "1. Hány állat van?",
         "a lista hossza"
        ],
        [
         "2. Melyik a legöregebb?",
         "maximumkiválasztás"
        ],
        [
         "3. Van-e ilyen faj?",
         "eldöntés"
        ],
        [
         "4. Milyen fajok vannak? Van-e köztük egyéves X?",
         "különbözők kigyűjtése, eldöntés két feltétellel"
        ],
        [
         "5. Melyik fajból van a legtöbb?",
         "megszámolás fajonként, aztán maximum"
        ],
        [
         "6. Átlagéletkor fajonként",
         "összeg és darab fajonként"
        ],
        [
         "7. Nevek fajonként külön fájlba",
         "szétválogatás fájlokba"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Halmaz: ismétlődés nélkül"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "fajok = set()\nfor f in ['kacsa', 'kutya', 'kacsa']:\n    fajok.add(f)\nprint(len(fajok), sorted(fajok))"
      },
      {
       "t": "hiba",
       "s": "A tankönyvi 3. feladat egyik alakjában `állatok[index] != faj` szerepel. Ez egy **szótárat** hasonlít szöveghez, ezért mindig „nincs” lenne az eredmény. Helyesen: `állatok[index]['faj'] != faj`."
      },
      {
       "t": "h",
       "s": "Pythonosan, ha már érted"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "állatok = [{'név': 'Lakli', 'kor': 12}, {'név': 'Puha', 'kor': 3}]\nprint(max(állatok, key=lambda á: á['kor'])['név'])"
      }
     ],
     "gy": [
      {
       "f": "3. feladat: kérj be egy fajt, és írd ki: „Van … a tanyán.” vagy „Nincs … a tanyán.”!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "fajok = []\nwith open('allatok.txt') as f:\n    for sor in f:\n        fajok.append(sor.split()[1])\nfaj = input('Faj: ')\ni = 0\nwhile i < len(fajok) and fajok[i] != faj:\n    i += 1\nif i < len(fajok):\n    print('Van', faj, 'a tanyán.')\nelse:\n    print('Nincs', faj, 'a tanyán.')"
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
           "van kutya"
          ],
          "nem": [
           "nincs"
          ]
         },
         {
          "be": [
           "ló"
          ],
          "ki": [
           "nincs ló"
          ]
         }
        ]
       }
      },
      {
       "f": "4. feladat: kérj be egy fajt, és döntsd el, van-e belőle egyéves állat! Írd ki: van vagy nincs.",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "faj = input('Faj: ')\nvan = False\nwith open('allatok.txt') as f:\n    for sor in f:\n        n, sf, kor = sor.split()\n        if sf == faj and int(kor) == 1:\n            van = True\nif van:\n    print('van')\nelse:\n    print('nincs')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "be": [
           "malac"
          ],
          "ki": [
           "van"
          ],
          "nem": [
           "nincs"
          ]
         },
         {
          "be": [
           "kutya"
          ],
          "ki": [
           "nincs"
          ]
         },
         {
          "be": [
           "ló"
          ],
          "ki": [
           "nincs"
          ]
         }
        ]
       }
      },
      {
       "f": "5. feladat: melyik fajból van a legtöbb, és hány? A faj nevét és a számot írd ki!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "db = {}\nwith open('allatok.txt') as f:\n    for sor in f:\n        faj = sor.split()[1]\n        db[faj] = db.get(faj, 0) + 1\nlegtöbb = None\nfor faj in db:\n    if legtöbb is None or db[faj] > db[legtöbb]:\n        legtöbb = faj\nprint(legtöbb, db[legtöbb])"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           "malac",
           3
          ]
         }
        ]
       }
      },
      {
       "f": "6. feladat: írd ki fajonként az átlagéletkort két tizedesre, ábécésorrendben, például: birka: 3.50",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "összeg, db = {}, {}\nwith open('allatok.txt') as f:\n    for sor in f:\n        n, faj, kor = sor.split()\n        összeg[faj] = összeg.get(faj, 0) + int(kor)\n        db[faj] = db.get(faj, 0) + 1\nfor faj in sorted(db):\n    print(f'{faj}: {összeg[faj] / db[faj]:.2f}')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           "birka: 3.50",
           "kacsa: 1.50",
           "malac: 1.67",
           "szarvasmarha: 3.00"
          ],
          "sor": 1
         }
        ]
       }
      },
      {
       "f": "7. feladat: minden faj neveit írd a fajról elnevezett fájlba, például kutya.txt!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "fajok = {}\nwith open('allatok.txt') as f:\n    for sor in f:\n        név, faj, kor = sor.split()\n        if faj not in fajok:\n            fajok[faj] = []\n        fajok[faj].append(név)\nfor faj in fajok:\n    with open(faj + '.txt', 'w') as ki:\n        for név in fajok[faj]:\n            print(név, file=ki)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           "[kutya.txt",
           "Hektor"
          ]
         },
         {
          "ki": [
           "[malac.txt",
           "Smafu"
          ]
         },
         {
          "ki": [
           "[szarvasmarha.txt",
           "Csinibaba"
          ]
         }
        ],
        "n": "A kész fájlok tartalmát a gép a program után mutatja."
       },
       "fo": [
        {
         "u": "11/programok/09_lecke/kutya.txt",
         "n": "kutya.txt",
         "m": 15
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Miért halmazba vagy szótárkulcsba gyűjtöd a fajokat?",
       "v": [
        "mert ott minden csak egyszer szerepel",
        "mert rendezett",
        "mert gyorsabban kiírható",
        "mert a lista nem tárol szöveget"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad a `db.get('ló', 0)`, ha nincs ilyen kulcs?",
       "v": [
        "0",
        "hibát",
        "None",
        "'ló'"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi az összefüggő feladatsor első lépése?",
       "v": [
        "az adatok beolvasása jól használható szerkezetbe",
        "a legnehezebb kérdés",
        "a kiírás szépítése",
        "a fájl törlése"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Hány kutya él a tanyán (allatok.txt)?",
       "v": [
        "2",
        "kettő"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "halmaz (set)",
       "m": "ismétlődés és sorrend nélküli gyűjtemény"
      },
      {
       "f": "get",
       "m": "a szótár kulcsához tartozó értéket, hiányzó kulcsnál az alapértéket adó tagfüggvény"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai",
       "z": {
        "u": "11/programok/09_lecke.zip",
        "n": "09_lecke.zip",
        "m": 2607
       },
       "l": [
        {
         "u": "11/programok/09_lecke/09_01_mindent_bele.py",
         "n": "09_01_mindent_bele.py",
         "m": 3421
        },
        {
         "u": "11/programok/09_lecke/allatok.txt",
         "n": "allatok.txt",
         "m": 248
        },
        {
         "u": "11/programok/09_lecke/birka.txt",
         "n": "birka.txt",
         "m": 14
        },
        {
         "u": "11/programok/09_lecke/kacsa.txt",
         "n": "kacsa.txt",
         "m": 16
        },
        {
         "u": "11/programok/09_lecke/kakas.txt",
         "n": "kakas.txt",
         "m": 9
        },
        {
         "u": "11/programok/09_lecke/kecske.txt",
         "n": "kecske.txt",
         "m": 11
        },
        {
         "u": "11/programok/09_lecke/kutya.txt",
         "n": "kutya.txt",
         "m": 15
        },
        {
         "u": "11/programok/09_lecke/liba.txt",
         "n": "liba.txt",
         "m": 8
        },
        {
         "u": "11/programok/09_lecke/macska.txt",
         "n": "macska.txt",
         "m": 16
        },
        {
         "u": "11/programok/09_lecke/malac.txt",
         "n": "malac.txt",
         "m": 20
        },
        {
         "u": "11/programok/09_lecke/szarvasmarha.txt",
         "n": "szarvasmarha.txt",
         "m": 11
        }
       ]
      }
     ]
    },
    {
     "id": "rendezsmetszetuni190-196",
     "cim": "Rendezés, metszet, unió",
     "o": "190–196",
     "cel": [
      "megérted a cserés rendezést, és használod a beépítettet",
      "két listából metszetet, uniót képzel",
      "követed a cserés rendezés lépéseit, és elkerülöd a másolás csapdáját"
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
      },
      {
       "t": "h",
       "s": "Mi történik belül?"
      },
      {
       "t": "p",
       "s": "A külső ciklus kijelöl egy helyet, a belső megkeresi, mi való oda. Az első kör után a **legkisebb** áll elöl, a második után a második legkisebb. Összehasonlítások száma: n·(n−1)/2."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "t = [5, 2, 8, 1]\nfor i in range(len(t) - 1):\n    for j in range(i + 1, len(t)):\n        if t[j] < t[i]:\n            t[i], t[j] = t[j], t[i]\n    print(i + 1, '. kör után:', t)"
      },
      {
       "t": "h",
       "s": "Nagybetű, kisbetű"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "szavak = ['Dalmata', 'bakancs', 'alma', 'Zebra']\nprint(sorted(szavak))\nprint(sorted(szavak, key=lambda s: s.lower()))"
      },
      {
       "t": "p",
       "s": "A nagybetűk kódja kisebb, ezért a Zebra megelőzi az almát. A `lower()` kulcs megoldja."
      },
      {
       "t": "h",
       "s": "Másolat vagy második név?"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "a = [1, 2]\nb = a\nc = a[:]\na.append(3)\nprint(b, c)"
      },
      {
       "t": "p",
       "s": "A `b = a` nem másol, csak **új nevet** ad ugyanannak a listának. Valódi másolat: `a[:]` vagy `list(a)`."
      },
      {
       "t": "h",
       "s": "Halmazműveletek"
      },
      {
       "t": "tab",
       "s": [
        [
         "Jel",
         "Művelet",
         "Jelentés"
        ],
        [
         "`A & B`",
         "metszet",
         "mindkettőben"
        ],
        [
         "`A.union(B)`",
         "unió",
         "legalább az egyikben"
        ],
        [
         "`A - B`",
         "különbség",
         "A-ban igen, B-ben nem"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Az uniónak rövid jele is van: `A | B`, magyar billentyűzeten Alt Gr + W. Ismétlődések kiszűrése: `list(set(lista))`, de a sorrend elvész."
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
      },
      {
       "f": "Fricska és Kökény első szavai: készíts közös szójegyzéket ismétlés nélkül, ábécésorrendben, vesszővel elválasztva! Ne használj halmazt!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "fricska = ['anya', 'maci', 'baba', 'labda']\nkökény = ['apa', 'autó', 'anya', 'labda']\nközös = fricska[:]\nfor szó in kökény:\n    if szó not in közös:\n        közös.append(szó)\nprint(', '.join(sorted(közös)))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "fricska = ['anya', 'maci', 'baba', 'labda']\nkökény = ['apa', 'autó', 'anya', 'labda']\n",
        "t": [
         {
          "ki": [
           "anya, apa, autó, baba, labda, maci"
          ]
         }
        ]
       }
      },
      {
       "f": "Rendezd a neveket hossz szerint növekvően, azonos hossznál ábécében: Lakli, Puha, Coca, Csinibaba, Zokni!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "nevek = ['Lakli', 'Puha', 'Coca', 'Csinibaba', 'Zokni']\nfor n in sorted(nevek, key=lambda x: (len(x), x)):\n    print(n)"
        },
        {
         "t": "p",
         "s": "A kulcs lehet **pár** is: előbb az első, egyezésnél a második dönt. Ez a többszintű rendezés."
        }
       ],
       "e": {
        "ny": "py",
        "k": "nevek = ['Lakli', 'Puha', 'Coca', 'Csinibaba', 'Zokni']\n",
        "t": [
         {
          "ki": [
           "Coca",
           "Puha",
           "Lakli",
           "Zokni",
           "Csinibaba"
          ],
          "sor": 1
         }
        ]
       }
      },
      {
       "f": "Írd meg a cserés rendezést csökkenő sorrendre! A lista: 3, 9, 1, 7",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "t = [3, 9, 1, 7]\nfor i in range(len(t) - 1):\n    for j in range(i + 1, len(t)):\n        if t[j] > t[i]:\n            t[i], t[j] = t[j], t[i]\nprint(t)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "t = [3, 9, 1, 7]\n",
        "t": [
         {
          "ki": [
           9,
           7,
           3,
           1
          ],
          "sor": 1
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
      },
      {
       "t": "v",
       "k": "a = [1]; b = a; a.append(2). Mi a b?",
       "v": [
        "[1, 2]",
        "[1]",
        "[2]",
        "hiba"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit ad `{1, 2, 3} - {2}`?",
       "v": [
        "{1, 3}",
        "{2}",
        "4",
        "{1, 2, 3}"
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
      },
      {
       "f": "többszintű rendezés",
       "m": "egyezés esetén további szempont dönt a sorrendről"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai (1. rész)",
       "z": {
        "u": "11/programok/10_lecke.zip",
        "n": "10_lecke.zip",
        "m": 2161
       },
       "l": [
        {
         "u": "11/programok/10_lecke/10_01_egyszeru_cseres_rendezes.py",
         "n": "10_01_egyszeru_cseres_rendezes.py",
         "m": 487
        },
        {
         "u": "11/programok/10_lecke/10_02_sorted_es_sort.py",
         "n": "10_02_sorted_es_sort.py",
         "m": 252
        },
        {
         "u": "11/programok/10_lecke/10_03_nagybetuk_es_kisbetuk_sorrendje.py",
         "n": "10_03_nagybetuk_es_kisbetuk_sorrendje.py",
         "m": 92
        },
        {
         "u": "11/programok/10_lecke/10_04_rendezett_allatok.py",
         "n": "10_04_rendezett_allatok.py",
         "m": 740
        },
        {
         "u": "11/programok/10_lecke/10_05_rendezett_allatok2.py",
         "n": "10_05_rendezett_allatok2.py",
         "m": 600
        },
        {
         "u": "11/programok/10_lecke/allatok.txt",
         "n": "allatok.txt",
         "m": 248
        }
       ]
      },
      {
       "c": "A könyv programjai (2. rész)",
       "z": {
        "u": "11/programok/11_lecke.zip",
        "n": "11_lecke.zip",
        "m": 1781
       },
       "l": [
        {
         "u": "11/programok/11_lecke/11_01_atszallas.py",
         "n": "11_01_atszallas.py",
         "m": 661
        },
        {
         "u": "11/programok/11_lecke/11_02_atszallas2.py",
         "n": "11_02_atszallas2.py",
         "m": 515
        },
        {
         "u": "11/programok/11_lecke/11_03_kozos_szavak.py",
         "n": "11_03_kozos_szavak.py",
         "m": 561
        },
        {
         "u": "11/programok/11_lecke/11_04_kozos_szavak2.py",
         "n": "11_04_kozos_szavak2.py",
         "m": 567
        }
       ]
      }
     ]
    },
    {
     "id": "szimulciksrletezzagppelkerettanterv",
     "cim": "Szimuláció: kísérletezz a géppel!",
     "o": "kerettanterv",
     "cel": [
      "véletlennel modellezel valódi folyamatot",
      "megvizsgálod, mit okoz a paraméterek változása"
     ],
     "b": [
      {
       "t": "p",
       "s": "Van, amit nem lehet vagy nem érdemes élesben kipróbálni: járvány, közlekedés, egy új büfépult. A **szimuláció** a valóság egyszerűsített mása, amelyet a gép sokszor lejátszik."
      },
      {
       "t": "tab",
       "s": [
        [
         "Lépés",
         "Példa: büfésor"
        ],
        [
         "mi számít?",
         "hányan érkeznek, mennyi a kiszolgálás"
        ],
        [
         "mit hagyunk el?",
         "ki mit vesz, milyen az idő"
        ],
        [
         "paraméterek",
         "érkezés esélye percenként, kiszolgálók száma"
        ],
        [
         "kérdés",
         "milyen hosszú lesz a sor?"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Büfésor"
      },
      {
       "t": "p",
       "s": "Percenként 1–3 diák érkezik, egy eladó percenként 1 diákot szolgál ki."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "import random\neladók = 1\nsor = 0\nleghosszabb = 0\nfor perc in range(15):\n    sor += random.randint(1, 3)\n    sor = max(0, sor - eladók)\n    leghosszabb = max(leghosszabb, sor)\nprint('A szünet végén', sor, 'diák áll sorban, a leghosszabb sor', leghosszabb)"
      },
      {
       "t": "p",
       "s": "Írd át az `eladók` értékét 2-re, majd 3-ra! Átlagosan 2 diák érkezik percenként, ezért **2 alatt a sor mindig nő**."
      },
      {
       "t": "h",
       "s": "Járvány"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "fertőzött = 5\negészséges = 995\nkontaktus = 5\ncsúcs = 0\nfor nap in range(1, 61):\n    új = fertőzött * kontaktus * 0.12 * egészséges / 1000\n    gyógyul = fertőzött * 0.2\n    egészséges -= új\n    fertőzött += új - gyógyul\n    csúcs = max(csúcs, fertőzött)\n    if nap % 10 == 0:\n        print(nap, '. nap:', round(fertőzött), 'fertőzött')\nprint('A csúcson egyszerre', round(csúcs), 'beteg')"
      },
      {
       "t": "p",
       "s": "Csökkentsd a `kontaktus` értékét 5-ről 3-ra: a csúcson 327 helyett csak 126 beteg lesz egyszerre, és később. Ezt jelenti a „görbe laposítása”."
      },
      {
       "t": "hiba",
       "s": "A szimuláció annyit ér, amennyit a **feltevései**. A fenti modellben mindenki egyformán találkozik mindenkivel: ez a valóságban nem igaz. Jóslat helyett a **változások irányát** mutatja jól."
      },
      {
       "t": "h",
       "s": "Véletlennel számolni: a π"
      },
      {
       "t": "p",
       "s": "Szórj pontokat egy 1 × 1-es négyzetbe! A negyedkörbe esők aránya π/4."
      }
     ],
     "gy": [
      {
       "f": "Becsüld meg a π értékét 20 000 véletlen ponttal, és írd ki két tizedesre!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "import random\nbenne = 0\nn = 20000\nfor i in range(n):\n    x = random.random()\n    y = random.random()\n    if x * x + y * y <= 1:\n        benne += 1\nprint(round(4 * benne / n, 2))"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           {
            "koz": [
             3.05,
             3.23
            ]
           }
          ]
         }
        ],
        "n": "Csak a becslést írd ki! 3,05 és 3,23 között fogadom el."
       }
      },
      {
       "f": "Két kockával dobsz 6000-szer. Hányszor lesz az összeg 7? Írd ki a darabszámot! (Várható: 1000 körül.)",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "import random\ndb = 0\nfor i in range(6000):\n    if random.randint(1, 6) + random.randint(1, 6) == 7:\n        db += 1\nprint(db)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           {
            "koz": [
             850,
             1150
            ]
           }
          ]
         }
        ],
        "n": "850 és 1150 között fogadom el."
       }
      },
      {
       "f": "Születésnap-paradoxon: 23 fős osztály, 1000 kísérlet. Hány kísérletben volt két azonos születésnap? (Várható: kb. 507.)",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "import random\njó = 0\nfor k in range(1000):\n    napok = [random.randint(1, 365) for i in range(23)]\n    if len(set(napok)) < 23:\n        jó += 1\nprint(jó)"
        },
        {
         "t": "p",
         "s": "23 ember 253 **párt** alkot, ezért ilyen nagy az esély. A megérzésünk itt becsap."
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           {
            "koz": [
             420,
             600
            ]
           }
          ]
         }
        ],
        "n": "420 és 600 között fogadom el."
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mi a szimuláció?",
       "v": [
        "a valóság egyszerűsített, géppel futtatott modellje",
        "számítógépes vírus",
        "pontos jóslat",
        "rajzfilm"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért futtatjuk sokszor?",
       "v": [
        "hogy a véletlen ingadozás kiegyenlítődjön",
        "hogy lassabb legyen",
        "mert elsőre hibás",
        "hogy több memóriát használjon"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mitől lesz rossz egy szimuláció eredménye?",
       "v": [
        "hibás feltevésektől",
        "túl sok kísérlettől",
        "a random modultól",
        "a kiírástól"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Hány százalék kb. annak esélye, hogy 23 ember közt van két azonos születésnapú?",
       "v": [
        "50",
        "51",
        "50%",
        "50,7"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "szimuláció",
       "m": "valós folyamat utánzása modellel, a paraméterek hatásának vizsgálatára"
      },
      {
       "f": "paraméter (modellnél)",
       "m": "a kísérlet változtatható beállítása, például az eladók száma"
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
      "átalakítod a csoportnaplót objektumorientálttá",
      "szövegesen kiírható és összehasonlítható objektumot írsz"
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
      },
      {
       "t": "h",
       "s": "Minden objektum"
      },
      {
       "t": "p",
       "s": "Eddig is objektumokkal dolgoztál: a lista is az, az `append` a tagfüggvénye."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "print(type(5), type('a'), type([1]))\nprint('alma'.upper())"
      },
      {
       "t": "tab",
       "s": [
        [
         "Más nevek",
         "Ugyanaz"
        ],
        [
         "tulajdonság",
         "jellemző, mező, attribútum, adattag"
        ],
        [
         "tagfüggvény",
         "metódus"
        ],
        [
         "objektum",
         "példány"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Amikor a print szépet ír: `__str__`"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "class Macska:\n    def __init__(self, név, év):\n        self.név = név\n        self.év = év\n\n    def __str__(self):\n        return f'{self.név} ({self.év})'\n\n    def kor(self, most):\n        return most - self.év\n\nz = Macska('Zokni', 2017)\nprint(z)\nprint(z.kor(2026))"
      },
      {
       "t": "p",
       "s": "`__str__` nélkül csak egy memóriacímet látnál. Az ilyen, dupla aláhúzásos tagfüggvényeket a Python **magától** hívja."
      },
      {
       "t": "tab",
       "s": [
        [
         "Tagfüggvény",
         "Mikor fut?"
        ],
        [
         "`__init__`",
         "létrehozáskor"
        ],
        [
         "`__str__`",
         "print és str() esetén"
        ],
        [
         "`__lt__`",
         "a `<` jelnél, így `sorted()` is használja"
        ],
        [
         "`__eq__`",
         "a `==` jelnél"
        ]
       ]
      },
      {
       "t": "h",
       "s": "Az egyik tagfüggvény hívhatja a másikat"
      },
      {
       "t": "p",
       "s": "Az `egerészik()` siker esetén meghívja az `eszik()`-et: `self.eszik(20)`. A `self.` előtag itt is kell!"
      },
      {
       "t": "hiba",
       "s": "Egy tulajdonság és egy tagfüggvény **nem viselheti ugyanazt a nevet**. Ha van `self.osztály` adatod, ne írj `def osztály(self)` függvényt: a `diák.osztály()` hívás hibát ad, mert szöveget próbálnál meghívni. (A tankönyvi mintakódban ez benne maradt.)"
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
      },
      {
       "f": "Írj Állat osztályt (név, faj, kor), olvasd be az allatok.txt-t objektumokba, és írd ki a malacok nevét!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "class Állat:\n    def __init__(self, név, faj, kor):\n        self.név = név\n        self.faj = faj\n        self.kor = kor\n\nállatok = []\nwith open('allatok.txt') as f:\n    for sor in f:\n        s = sor.split()\n        állatok.append(Állat(s[0], s[1], int(s[2])))\nfor á in állatok:\n    if á.faj == 'malac':\n        print(á.név)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "class Állat:\n    def __init__(self, név, faj, kor):\n        ",
        "t": [
         {
          "ki": [
           "Dinka",
           "Coca",
           "Smafu"
          ],
          "nem": [
           "Lakli"
          ],
          "sor": 1
         },
         {
          "ki": [
           "Bodri kutya 3"
          ],
          "hiv": "_a = Állat('Bodri', 'kutya', 3)\nprint(_a.név, _a.faj, _a.kor)"
         }
        ]
       },
       "fo": [
        {
         "u": "11/programok/13_lecke/allatok.txt",
         "n": "allatok.txt",
         "m": 248
        }
       ]
      },
      {
       "f": "Macskák csatája: az legyen a „kisebb”, akinek kisebb a tapasztalata! Írd meg az `__init__(név, tapasztalat)` és a `__lt__` tagfüggvényt!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "class Macska:\n    def __init__(self, név, tapasztalat):\n        self.név = név\n        self.tapasztalat = tapasztalat\n\n    def __lt__(self, másik):\n        return self.tapasztalat < másik.tapasztalat\n\na = Macska('Csilus', 20)\nb = Macska('Zokni', 45)\nif a < b:\n    print(a.név, 'elszalad')\nelse:\n    print(b.név, 'elszalad')"
        }
       ],
       "e": {
        "ny": "py",
        "k": "class Macska:\n    def __init__(self, név, tapasztalat):\n        ",
        "t": [
         {
          "ki": [
           "True False"
          ],
          "hiv": "print(Macska('A', 20) < Macska('B', 45), Macska('A', 50) < Macska('B', 45))"
         }
        ]
       }
      },
      {
       "f": "Írj Számla osztályt! Tárolja a tulajdonost és az egyenleget, legyen befizet(összeg), és a print így írja ki: Anna: 1500 Ft",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "class Számla:\n    def __init__(self, tulajdonos):\n        self.tulajdonos = tulajdonos\n        self.egyenleg = 0\n\n    def befizet(self, összeg):\n        self.egyenleg += összeg\n\n    def __str__(self):\n        return f'{self.tulajdonos}: {self.egyenleg} Ft'"
        }
       ],
       "e": {
        "ny": "py",
        "k": "class Számla:\n    def __init__(self, tulajdonos):\n        ",
        "t": [
         {
          "ki": [
           "Anna: 1500 Ft"
          ],
          "hiv": "_s = Számla('Anna')\n_s.befizet(1000)\n_s.befizet(500)\nprint(_s)"
         }
        ]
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
      },
      {
       "t": "v",
       "k": "Melyik tagfüggvényt hívja a print?",
       "v": [
        "`__str__`",
        "`__init__`",
        "`__lt__`",
        "`print`"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért baj, ha egy adat és egy tagfüggvény neve egyezik?",
       "v": [
        "az adat eltakarja a függvényt",
        "lassabb lesz",
        "túl hosszú a kód",
        "nem baj"
       ],
       "m": ""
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
      },
      {
       "f": "__str__",
       "m": "az objektum szöveges alakját megadó különleges tagfüggvény"
      },
      {
       "f": "példányosítás",
       "m": "objektum létrehozása osztályból"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai (1. rész)",
       "z": {
        "u": "11/programok/13_lecke.zip",
        "n": "13_lecke.zip",
        "m": 2104
       },
       "l": [
        {
         "u": "11/programok/13_lecke/13_01_osztalyok01.py",
         "n": "13_01_osztalyok01.py",
         "m": 385
        },
        {
         "u": "11/programok/13_lecke/13_02_osztalyok02.py",
         "n": "13_02_osztalyok02.py",
         "m": 385
        },
        {
         "u": "11/programok/13_lecke/13_03_osztalyok03.py",
         "n": "13_03_osztalyok03.py",
         "m": 503
        },
        {
         "u": "11/programok/13_lecke/13_04_allataink.py",
         "n": "13_04_allataink.py",
         "m": 420
        },
        {
         "u": "11/programok/13_lecke/13_05_allataink_szotarral.py",
         "n": "13_05_allataink_szotarral.py",
         "m": 344
        },
        {
         "u": "11/programok/13_lecke/allatok.txt",
         "n": "allatok.txt",
         "m": 248
        }
       ]
      },
      {
       "c": "A könyv programjai (2. rész)",
       "z": null,
       "l": [
        {
         "u": "11/programok/15_lecke/15_01_macsek.py",
         "n": "15_01_macsek.py",
         "m": 1749
        }
       ]
      }
     ]
    },
    {
     "id": "csoportnaplegyprogramhro197-213",
     "cim": "Csoportnapló: egy program három élete",
     "o": "197–213",
     "cel": [
      "összetett adatfeldolgozó programot építesz lépésről lépésre",
      "megindoklod, mikor éri meg az objektumorientált megoldás"
     ],
     "b": [
      {
       "t": "p",
       "s": "A naplo.txt soraiban név, osztály és jegyek állnak, vesszővel elválasztva. A `t` a témazárót jelöli."
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "with open('naplo.txt') as f:\n    print(f.read())"
      },
      {
       "t": "h",
       "s": "Tervezés előbb: milyen adatszerkezet?"
      },
      {
       "t": "tab",
       "s": [
        [
         "Adat",
         "Döntés",
         "Miért?"
        ],
        [
         "név",
         "egy szöveg",
         "sosem kell külön a vezetéknév"
        ],
        [
         "osztály",
         "egy szöveg",
         "az évfolyam kiszámítható belőle"
        ],
        [
         "jegyek",
         "**két** lista: rendes, témazáró",
         "minden kérdésnél külön kellenek"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Az évfolyamot **nem** tároljuk külön: évváltáskor két helyen kellene átírni, és egy kimaradna."
      },
      {
       "t": "h",
       "s": "1. élet: szótárak"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "diákok = []\nwith open('naplo.txt') as f:\n    for sor in f:\n        név, osztály, jegyek = sor.strip().split(', ')\n        d = {'név': név, 'osztály': osztály, 'rendes': [], 'tz': []}\n        for j in jegyek.split():\n            if len(j) == 2:\n                d['tz'].append(int(j[0]))\n            else:\n                d['rendes'].append(int(j))\n        diákok.append(d)\nfor d in diákok:\n    print(d['név'], len(d['rendes']), len(d['tz']))"
      },
      {
       "t": "h",
       "s": "2. élet: osztály, mint tároló"
      },
      {
       "t": "p",
       "s": "A szótárból `Diák` objektum lesz, a jegyek szétválogatása az `__init__`-be kerül. A főprogram rövidül, de a számolás még kívül van. Ennyiért nem érte volna meg."
      },
      {
       "t": "h",
       "s": "3. élet: az osztály tud is valamit"
      },
      {
       "t": "p",
       "s": "A `diák.átlag()` elrejti, **hogyan** számolunk. Ha az iskola holnaptól az órai jegyet félnek veszi, egyetlen tagfüggvényt írsz át, és az egész program jó marad."
      },
      {
       "t": "tab",
       "s": [
        [
         "Kérdés",
         "Szótárral",
         "Osztállyal"
        ],
        [
         "gyors, kis program",
         "jó",
         "fölösleges"
        ],
        [
         "sok művelet ugyanazon az adaton",
         "szétszórt függvények",
         "egy helyen"
        ],
        [
         "csapatmunka",
         "nehéz megtalálni",
         "`diák.` után látszik"
        ]
       ]
      }
     ],
     "gy": [
      {
       "f": "Kik nem írták meg mind a három témazárót? Írd ki a nevüket!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "with open('naplo.txt') as f:\n    for sor in f:\n        név, osztály, jegyek = sor.strip().split(', ')\n        tz = 0\n        for j in jegyek.split():\n            if j[-1] == 't':\n                tz += 1\n        if tz < 3:\n            print(név)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           "Nagy Cikornya",
           "Kiss Hokedli"
          ],
          "nem": [
           "Klassz Piruett",
           "Nagy Bukta"
          ]
         }
        ]
       }
      },
      {
       "f": "Ki számíthat felelésre? Akinek a rendes jegyeinek száma kisebb, mint a legtöbb rendes jegy 80%-a. Írd ki a neveket!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "adat = []\nwith open('naplo.txt') as f:\n    for sor in f:\n        név, osztály, jegyek = sor.strip().split(', ')\n        db = 0\n        for j in jegyek.split():\n            if j[-1] != 't':\n                db += 1\n        adat.append([név, db])\nlegtöbb = 0\nfor név, db in adat:\n    if db > legtöbb:\n        legtöbb = db\nfor név, db in adat:\n    if db < legtöbb * 0.8:\n        print(név)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           "Kiss Hokedli",
           "Papp Pizsama",
           "Nagy Bukta",
           "Majdnem Jeles"
          ],
          "nem": [
           "Nagy Cikornya",
           "Falus Bizsu"
          ]
         }
        ]
       }
      },
      {
       "f": "Írd meg a Diák osztályt! `__init__(self, sor)` a fájl egy sorát kapja; legyen jegyek_száma(milyen) tagfüggvénye, ahol milyen: 'rendes', 'témazáró' vagy 'összes'!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "class Diák:\n    def __init__(self, sor):\n        név, osztály, jegyek = sor.strip().split(', ')\n        self.név = név\n        self.rendes = []\n        self.témazáró = []\n        for j in jegyek.split():\n            if j[-1] == 't':\n                self.témazáró.append(int(j[0]))\n            else:\n                self.rendes.append(int(j))\n\n    def jegyek_száma(self, milyen):\n        if milyen == 'rendes':\n            return len(self.rendes)\n        if milyen == 'témazáró':\n            return len(self.témazáró)\n        return len(self.rendes) + len(self.témazáró)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "class Diák:\n    def __init__(self, sor):\n        ",
        "t": [
         {
          "ki": [
           "Teszt Elek 3 2 5"
          ],
          "hiv": "_d = Diák('Teszt Elek, 11x, 5 4t 3 2t 1')\nprint(_d.név, _d.jegyek_száma('rendes'), _d.jegyek_száma('témazáró'), _d.jegyek_száma('összes'))"
         }
        ]
       }
      },
      {
       "f": "Írd ki mindenki nevét, átlagát két tizedesre (a témazáró duplán számít) és év végi jegyét! 1,7-ig 1-es, 4,5-től 5-ös, közte kerekítés.",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "with open('naplo.txt') as f:\n    for sor in f:\n        név, osztály, jegyek = sor.strip().split(', ')\n        összeg = db = 0\n        for j in jegyek.split():\n            súly = 2 if j[-1] == 't' else 1\n            összeg += int(j[0]) * súly\n            db += súly\n        á = összeg / db\n        if á <= 1.7:\n            jegy = 1\n        elif á >= 4.5:\n            jegy = 5\n        else:\n            jegy = int(á + 0.5)\n        print(név, f'{á:.2f}', jegy)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           "Nagy Cikornya 3.71 4",
           "Nagy Bukta 1.67 1",
           "Majdnem Jeles 4.46 4"
          ],
          "sor": 1
         }
        ]
       }
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Miért nem tároljuk külön az évfolyamot?",
       "v": [
        "mert kiszámítható, és két helyen kellene frissíteni",
        "mert szám",
        "mert titkos",
        "mert nem kérdezik"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mikor éri meg osztályt írni?",
       "v": [
        "ha ugyanazon az adaton sok műveletet végzünk, vagy többen dolgozunk",
        "mindig",
        "soha",
        "csak játékoknál"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mi az egységbezárás haszna az átlagnál?",
       "v": [
        "a számítás módja egyetlen helyen módosítható",
        "gyorsabb a program",
        "kevesebb jegy kell",
        "nem kell fájl"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "karbantarthatóság",
       "m": "mennyire könnyű a programot később megérteni és módosítani"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai (1. rész)",
       "z": {
        "u": "11/programok/12_lecke.zip",
        "n": "12_lecke.zip",
        "m": 1190
       },
       "l": [
        {
         "u": "11/programok/12_lecke/12_01_csoportnaplo.py",
         "n": "12_01_csoportnaplo.py",
         "m": 2164
        },
        {
         "u": "11/programok/12_lecke/naplo.txt",
         "n": "naplo.txt",
         "m": 370
        }
       ]
      },
      {
       "c": "A könyv programjai (2. rész)",
       "z": {
        "u": "11/programok/14_lecke.zip",
        "n": "14_lecke.zip",
        "m": 1154
       },
       "l": [
        {
         "u": "11/programok/14_lecke/14_01_csoportnaplo2.py",
         "n": "14_01_csoportnaplo2.py",
         "m": 2014
        },
        {
         "u": "11/programok/14_lecke/naplo.txt",
         "n": "naplo.txt",
         "m": 370
        }
       ]
      },
      {
       "c": "A könyv programjai (3. rész)",
       "z": {
        "u": "11/programok/16_lecke.zip",
        "n": "16_lecke.zip",
        "m": 1336
       },
       "l": [
        {
         "u": "11/programok/16_lecke/16_01_csoportnaplo3.py",
         "n": "16_01_csoportnaplo3.py",
         "m": 2908
        },
        {
         "u": "11/programok/16_lecke/naplo.txt",
         "n": "naplo.txt",
         "m": 370
        }
       ]
      }
     ]
    },
    {
     "id": "kulcsszavasparamtereksmo214-217",
     "cim": "Kulcsszavas paraméterek és modulok",
     "o": "214–217",
     "cel": [
      "alapértelmezett és kulcsszavas paramétert használsz",
      "saját modult írsz és importálsz",
      "eligazodsz a névterek és az importálás módjai között"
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
      },
      {
       "t": "h",
       "s": "Melyik hívás jó?"
      },
      {
       "t": "p",
       "s": "Adott: `def köszön(hogyan='Ave,', kinek='Caesar')`"
      },
      {
       "t": "tab",
       "s": [
        [
         "Hívás",
         "Eredmény"
        ],
        [
         "`köszön('Szia,', 'Panna')`",
         "jó: helyzet szerint"
        ],
        [
         "`köszön()`",
         "jó: Ave, Caesar!"
        ],
        [
         "`köszön(kinek='Panna')`",
         "jó: Ave, Panna!"
        ],
        [
         "`köszön('Szia,', kinek='Panna')`",
         "jó: előbb a helyzeti, aztán a kulcsszavas"
        ],
        [
         "`köszön(kinek='Panna', 'Szia,')`",
         "**hiba**: kulcsszavas után helyzeti"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A `köszön(kinek=kinek)` sem elírás: balra a **paraméter** neve áll, jobbra a **változódé**."
      },
      {
       "t": "h",
       "s": "Névtér"
      },
      {
       "t": "p",
       "s": "A `beka.békák` azt jelenti: a `beka` névtérben lévő `békák`. Így két modulban is lehet azonos nevű függvény, nem keverednek össze."
      },
      {
       "t": "hiba",
       "s": "A `from beka import Béka` rövidebb, de ha neked is van `Béka` nevű osztályod, az egyik eltakarja a másikat, figyelmeztetés nélkül."
      },
      {
       "t": "h",
       "s": "Hasznos beépített modulok"
      },
      {
       "t": "tab",
       "s": [
        [
         "Modul",
         "Mire?"
        ],
        [
         "`random`",
         "`randint`, `choice`, `shuffle`, `sample`"
        ],
        [
         "`math`",
         "`sqrt`, `pi`, `ceil`, `floor`"
        ],
        [
         "`datetime`",
         "dátumszámítás"
        ],
        [
         "`os`",
         "fájlnevek, mappák"
        ],
        [
         "`csv`, `json`",
         "táblázatos és szerkezetes adatfájl"
        ]
       ]
      },
      {
       "t": "p",
       "s": "A `pip install név` további, mások által írt modult telepít. Csak ismert forrásból!"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "import math\nprint(math.pi, math.sqrt(2))\nprint(math.ceil(61 / 60), math.floor(61 / 60))"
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
      },
      {
       "f": "Írj függvényt: üdvözöl(név, napszak='nap', jel='!'), amely például ezt adja vissza: „Jó napot, Anna!” A napszak ragja legyen: nap → napot, reggel → reggelt, este → estét!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "def üdvözöl(név, napszak='nap', jel='!'):\n    ragos = {'nap': 'napot', 'reggel': 'reggelt', 'este': 'estét'}\n    return 'Jó ' + ragos[napszak] + ', ' + név + jel"
        }
       ],
       "e": {
        "ny": "py",
        "k": "def üdvözöl(név, napszak='nap', jel='!'):\n    ",
        "t": [
         {
          "ki": [
           "Jó napot, Anna!"
          ],
          "hiv": "print(üdvözöl('Anna'))"
         },
         {
          "ki": [
           "Jó estét, Béla!"
          ],
          "hiv": "print(üdvözöl('Béla', 'este'))"
         },
         {
          "ki": [
           "Jó reggelt, Éva."
          ],
          "hiv": "print(üdvözöl('Éva', jel='.', napszak='reggel'))"
         }
        ]
       }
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
      },
      {
       "t": "v",
       "k": "Mit jelent a `import modul as m`?",
       "v": [
        "m néven használom a modult",
        "m darabot töltök be",
        "másolatot készít",
        "törli az eredetit"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mire jó a névtér?",
       "v": [
        "hogy azonos nevek ne keveredjenek",
        "gyorsítja a programot",
        "titkosít",
        "menüt készít"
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
      },
      {
       "f": "névtér",
       "m": "a nevek „lakóhelye”; a modulnév.név alak mutatja, honnan való a név"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai",
       "z": {
        "u": "11/programok/17_lecke.zip",
        "n": "17_lecke.zip",
        "m": 1277
       },
       "l": [
        {
         "u": "11/programok/17_lecke/17_01_kulcszo.py",
         "n": "17_01_kulcszo.py",
         "m": 1249
        },
        {
         "u": "11/programok/17_lecke/17_02_modulok.py",
         "n": "17_02_modulok.py",
         "m": 181
        },
        {
         "u": "11/programok/17_lecke/beka.py",
         "n": "beka.py",
         "m": 538
        }
       ]
      }
     ]
    },
    {
     "id": "grafikusfellettkinter218-230",
     "cim": "Grafikus felület: tkinter",
     "o": "218–230",
     "cel": [
      "ablakot, gombot, beviteli mezőt készítesz",
      "megérted a főciklust és az eseménykezelést",
      "érted, hogyan kapnak a gombok eseményt, és mire valók a különleges változók"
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
      },
      {
       "t": "h",
       "s": "Eseményvezérelt programozás"
      },
      {
       "t": "p",
       "s": "A konzolos programnak eleje és vége van. A grafikus program **vár**: olyan, mint az inas, aki a gazdája mellett áll, és ugrik, ha szólnak. Az eseményt (kattintás, billentyű) az operációs rendszer veszi észre, és annak az ablaknak adja, amelyik **fókuszban** van."
      },
      {
       "t": "tipp",
       "s": "A `mainloop()` utáni sor csak az ablak **bezárása** után fut le."
      },
      {
       "t": "h",
       "s": "Miért kell StringVar és IntVar?"
      },
      {
       "t": "p",
       "s": "A rádiógombok egy közös változón át tudnak egymásról. Ha az egyik beír egy értéket, a többi magától kikapcsol."
      },
      {
       "t": "tab",
       "s": [
        [
         "Változó",
         "Tartalom",
         "Kinek?"
        ],
        [
         "`StringVar`",
         "szöveg",
         "rádiógomb-csoport"
        ],
        [
         "`IntVar`",
         "0 vagy 1",
         "jelölőnégyzet"
        ]
       ]
      },
      {
       "t": "p",
       "s": "Olvasás: `változó.get()`, írás: `változó.set('x')`."
      },
      {
       "t": "h",
       "s": "pack vagy grid?"
      },
      {
       "t": "p",
       "s": "`pack()`: egymás alá vagy mellé, gyors. `grid(row=, column=)`: rács, űrlapokhoz. Egy kereten belül a kettőt **ne keverd**, mert a program lefagyhat! Bonyolult ablakhoz: több `Frame`, mindegyikben egyféle elrendezés."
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
      },
      {
       "f": "Rajzold le (papíron) egy jegykalkulátor ablakát, és sorold fel a vezérlőelemeket!",
       "m": [
        {
         "t": "p",
         "s": "Entry a pontszámnak, Label a felirata, Button „Számol”, Label az eredménynek, Checkbutton „dupla súly”. Elrendezés: grid, 3 sor és 2 oszlop. Esemény: a gomb `command`-ja, és az Enter: `entry.bind('<Return>', függvény)`."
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
      },
      {
       "t": "v",
       "k": "Két rádiógomb egyszerre van bekapcsolva. Mi a hiba oka?",
       "v": [
        "nem ugyanaz a változójuk",
        "rossz a színük",
        "hiányzik a mainloop",
        "grid helyett pack van"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mikor fut le a mainloop() utáni sor?",
       "v": [
        "az ablak bezárása után",
        "azonnal",
        "minden kattintáskor",
        "soha"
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
      },
      {
       "f": "esemény",
       "m": "a felhasználó vagy a rendszer jelzése, amelyre a program reagál"
      },
      {
       "f": "eseményvezérelt program",
       "m": "az utasítások sorrendjét a felhasználó műveletei szabják meg"
      }
     ]
    },
    {
     "id": "mhelysajttmbsprszban218-230",
     "cim": "Műhely: Sajáttömb és Pár szóban",
     "o": "218–230",
     "cel": [
      "két teljes asztali alkalmazást építesz fel",
      "párbeszédablakot, menüt, betűkészletet kezelsz"
     ],
     "b": [
      {
       "t": "p",
       "s": "A kódokat a saját gépeden futtasd, Thonnyban vagy IDLE-ben. Windowson a `.pyw` kiterjesztésnél nem nyílik fekete ablak."
      },
      {
       "t": "h",
       "s": "Sajáttömb: a váz"
      },
      {
       "t": "p",
       "s": "Tervezz tagfüggvényekben! Mindegyik egyetlen dolgot csinál, az `__init__` csak meghívja őket."
      },
      {
       "t": "kod",
       "ny": "python",
       "s": "import os\nimport tkinter\nimport tkinter.filedialog\nimport tkinter.messagebox\n\nclass Sajáttömb:\n    def __init__(self, ablak):\n        self.ablak = ablak\n        self.fájlnév = None\n        self.mező = tkinter.Text(ablak, undo=True)\n        self.mező.pack(expand=True, fill='both')\n        self.menü()\n        self.címsor()\n\n    def menü(self):\n        sor = tkinter.Menu(self.ablak)\n        fájl = tkinter.Menu(sor, tearoff=0)\n        fájl.add_command(label='Új', command=self.új)\n        fájl.add_command(label='Megnyitás', command=self.megnyit)\n        fájl.add_command(label='Mentés', command=self.ment)\n        fájl.add_separator()\n        fájl.add_command(label='Kilépés', command=self.ablak.destroy)\n        sor.add_cascade(label='Fájl', menu=fájl)\n        súgó = tkinter.Menu(sor, tearoff=0)\n        súgó.add_command(label='Névjegy', command=self.névjegy)\n        sor.add_cascade(label='Súgó', menu=súgó)\n        self.ablak.config(menu=sor)\n\n    def címsor(self):\n        név = os.path.basename(self.fájlnév) if self.fájlnév else 'névtelen'\n        self.ablak.title(név + ' - Sajáttömb')\n\n    def új(self):\n        self.mező.delete('1.0', 'end')\n        self.fájlnév = None\n        self.címsor()\n\n    def megnyit(self):\n        név = tkinter.filedialog.askopenfilename(filetypes=[('Szövegfájl', '*.txt')])\n        if név:\n            with open(név, encoding='utf-8') as f:\n                tartalom = f.read()\n            self.új()\n            self.mező.insert('1.0', tartalom)\n            self.fájlnév = név\n            self.címsor()\n\n    def ment(self):\n        név = self.fájlnév or tkinter.filedialog.asksaveasfilename(defaultextension='.txt')\n        if név:\n            with open(név, 'w', encoding='utf-8') as f:\n                f.write(self.mező.get('1.0', 'end-1c'))\n            self.fájlnév = név\n            self.címsor()\n\n    def névjegy(self):\n        tkinter.messagebox.showinfo('Névjegy', 'Sajáttömb, készítette: a 11. évfolyam')\n\nif __name__ == '__main__':\n    főablak = tkinter.Tk()\n    Sajáttömb(főablak)\n    főablak.mainloop()"
      },
      {
       "t": "h",
       "s": "Mire figyelj benne?"
      },
      {
       "t": "ul",
       "s": [
        "`'1.0'`: 1. sor, **0.** karakter. Az `'end-1c'` levágja a mező végén mindig ott lévő plusz sorvégét.",
        "`if név:` – ha a felhasználó Mégse gombot nyom, üres szöveget kapunk, és nem csinálunk semmit.",
        "Előbb olvassuk be a fájlt, és csak utána töröljük a mezőt: ha a beolvasás hibás, a régi szöveg megmarad."
       ]
      },
      {
       "t": "h",
       "s": "Beállítások ablak"
      },
      {
       "t": "p",
       "s": "A `Toplevel` új ablak ugyanabban a programban. Rádiógomb a színhez, jelölőnégyzet a félkövérhez:"
      },
      {
       "t": "kod",
       "ny": "python",
       "s": "def beállítások(self):\n    w = tkinter.Toplevel(self.ablak)\n    w.title('Beállítások')\n    színek = {'világos': ('white', 'black'), 'sötét': ('black', 'white')}\n\n    def színez():\n        háttér, betű = színek[self.szín.get()]\n        self.mező.config(background=háttér, foreground=betű, insertbackground=betű)\n\n    def vastagít():\n        self.mező.config(font=('Consolas', 12, 'bold' if self.vastag.get() else 'normal'))\n\n    for név in színek:\n        tkinter.Radiobutton(w, text=név, variable=self.szín, value=név, command=színez).pack(anchor='w')\n    tkinter.Checkbutton(w, text='félkövér', variable=self.vastag, command=vastagít).pack(anchor='w')"
      },
      {
       "t": "p",
       "s": "Az `__init__`-be ez kell: `self.szín = tkinter.StringVar(value='világos')` és `self.vastag = tkinter.IntVar()`, a menübe pedig egy új `add_command`. A színek szótárban vannak, így egy új séma **egyetlen sor**."
      },
      {
       "t": "h",
       "s": "Pár szóban: kilenc gomb"
      },
      {
       "t": "kod",
       "ny": "python",
       "s": "import random\nimport tkinter\n\ndef beolvas():\n    szavak = {}\n    with open('szavak.txt', encoding='utf-8') as f:\n        for sor in f:\n            magyar, angol = sor.split()\n            szavak[magyar] = angol\n    return dict(random.sample(list(szavak.items()), 9))\n\nclass PárSzóban:\n    def __init__(self, ablak, szavak):\n        self.szavak = szavak\n        self.hátra = list(szavak)\n        random.shuffle(self.hátra)\n        self.kérdés = tkinter.Label(ablak, font=('Arial', 16))\n        self.kérdés.pack(pady=10)\n        keret = tkinter.Frame(ablak)\n        keret.pack()\n        self.gombok = {}\n        angolok = list(szavak.values())\n        random.shuffle(angolok)\n        for i, angol in enumerate(angolok):\n            g = tkinter.Button(keret, text=angol, width=14, command=lambda a=angol: self.tipp(a))\n            g.grid(row=i // 3, column=i % 3, padx=3, pady=3)\n            self.gombok[angol] = g\n        self.frissít()\n\n    def frissít(self):\n        if self.hátra:\n            self.kérdés.config(text=self.hátra[0] + ' angolul:')\n        else:\n            self.kérdés.config(text='Kifogytam a szavakból.')\n\n    def tipp(self, angol):\n        if self.hátra and self.szavak[self.hátra[0]] == angol:\n            self.gombok[angol].config(state='disabled')\n            self.hátra.pop(0)\n            self.frissít()\n\nif __name__ == '__main__':\n    főablak = tkinter.Tk()\n    főablak.title('Pár szóban')\n    PárSzóban(főablak, beolvas())\n    főablak.mainloop()"
      },
      {
       "t": "h",
       "s": "A lambda csapdája"
      },
      {
       "t": "p",
       "s": "A ciklusban a `command=lambda: self.tipp(angol)` minden gombnál az **utolsó** szót adná, mert a függvény csak kattintáskor nézi meg a változót. Az `a=angol` alapértéke viszont már a gomb készítésekor rögzül. Nézd meg ablak nélkül:"
      },
      {
       "t": "kod",
       "ny": "py",
       "s": "rossz = []\njó = []\nfor szó in ['fa', 'ház', 'kulcs']:\n    rossz.append(lambda: szó)\n    jó.append(lambda s=szó: s)\nprint([f() for f in rossz])\nprint([f() for f in jó])"
      }
     ],
     "gy": [
      {
       "f": "Hogyan kerül az i-edik gomb a 3 × 3-as rácsba? Írd ki 0-tól 8-ig a sort és az oszlopot!",
       "m": [
        {
         "t": "kod",
         "ny": "py",
         "s": "for i in range(9):\n    print(i // 3, i % 3)"
        }
       ],
       "e": {
        "ny": "py",
        "k": "# Ide írd a programodat!\n",
        "t": [
         {
          "ki": [
           0,
           0,
           0,
           1,
           0,
           2,
           1,
           0,
           1,
           1,
           1,
           2,
           2,
           0,
           2,
           1,
           2,
           2
          ],
          "sor": 1
         }
        ]
       }
      },
      {
       "f": "Bővítsd a Pár szóban programot pontszámmal! Mit írsz át?",
       "m": [
        {
         "t": "p",
         "s": "Az `__init__`-be `self.hiba = 0` és egy új Label kerül. A `tipp()` kap egy `else` ágat: `self.hiba += 1`, majd a Label frissítése. A végén kiírod: „Kész, 2 hibával.”"
        }
       ]
      },
      {
       "f": "A Sajáttömb kilépéskor kérdezzen rá a mentésre! Mi kell hozzá?",
       "m": [
        {
         "t": "p",
         "s": "Egy `kilép()` tagfüggvény: ha `self.mező.edit_modified()` igaz, `tkinter.messagebox.askyesnocancel('Kilépés', 'Mented a változásokat?')`. Igen: ment, majd destroy; Nem: destroy; Mégse: semmi. A Kilépés menü és a bezárás gomb is ezt hívja: `ablak.protocol('WM_DELETE_WINDOW', self.kilép)`."
        }
       ]
      }
     ],
     "k": [
      {
       "t": "v",
       "k": "Mit jelent a '1.0' a Text elemnél?",
       "v": [
        "első sor, nulladik karakter",
        "verziószám",
        "első oldal",
        "egy egész nulla tized"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Miért kell a `lambda a=angol:` alak a ciklusban?",
       "v": [
        "hogy minden gomb a saját szavát jegyezze meg",
        "mert rövidebb",
        "hogy véletlen legyen",
        "mert a grid kéri"
       ],
       "m": ""
      },
      {
       "t": "v",
       "k": "Mit kapsz, ha a felhasználó a fájlválasztóban a Mégse gombra kattint?",
       "v": [
        "üres értéket",
        "hibaüzenetet",
        "új fájlt",
        "a régi fájlnevet mindig"
       ],
       "m": ""
      },
      {
       "t": "be",
       "k": "Melyik sorba (0-tól) kerül a 7-es indexű gomb, ha sor = i // 3?",
       "v": [
        "2"
       ],
       "m": ""
      }
     ],
     "sz": [
      {
       "f": "párbeszédablak",
       "m": "rövid kérdésre, választásra szolgáló kis ablak, például fájlválasztó"
      },
      {
       "f": "Toplevel",
       "m": "a program további, önálló ablaka"
      }
     ],
     "fo": [
      {
       "c": "A könyv programjai (1. rész)",
       "z": null,
       "l": [
        {
         "u": "11/programok/18_lecke/18_01_sajattomb.py",
         "n": "18_01_sajattomb.py",
         "m": 3643
        }
       ]
      },
      {
       "c": "A könyv programjai (2. rész)",
       "z": null,
       "l": [
        {
         "u": "11/programok/19_lecke/19_01_sajattomb2.py",
         "n": "19_01_sajattomb2.py",
         "m": 6720
        }
       ]
      },
      {
       "c": "A könyv programjai (3. rész)",
       "z": {
        "u": "11/programok/20_lecke.zip",
        "n": "20_lecke.zip",
        "m": 1221
       },
       "l": [
        {
         "u": "11/programok/20_lecke/20_01_parszoban.py",
         "n": "20_01_parszoban.py",
         "m": 2514
        },
        {
         "u": "11/programok/20_lecke/szavak.txt",
         "n": "szavak.txt",
         "m": 177
        }
       ]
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
["Zsurkán Emánuel","F","humán","orosz","német",32,34,15]],"valt":"A2:H151","f":[{"c":"I2","f":"Mennyi az összpontszám (matematika, magyar, szóbeli)?","m":"=SZUM(F2:H2)","s":"SZUM soronként","le":"I151"},{"c":"L2","f":"Hány humán tagozatos jelentkező van?","m":"=DARABTELI(C2:C151;\"humán\")","s":"DARABTELI a C oszlopon"},{"c":"L3","f":"Hány humán tagozatos lány (L) van?","m":"=DARABHATÖBB(C2:C151;\"humán\";B2:B151;\"L\")","s":"DARABHATÖBB(tart1;felt1;tart2;felt2)"},{"c":"L4","f":"Mennyi a reál tagozatosok matematikaátlaga?","m":"=ÁTLAGHA(C2:C151;\"reál\";F2:F151)","s":"ÁTLAGHA(hol;mit;mit átlagolok)"},{"c":"L5","f":"Hány reálos ért el legalább 45 pontot matematikából?","m":"=DARABHATÖBB(C2:C151;\"reál\";F2:F151;\">=45\")","s":"A feltétel: \">=45\""},{"c":"L6","f":"Mennyi a legjobb összpontszám?","m":"=MAX(I2:I151)","s":"MAX"},{"c":"L7","f":"Mennyi a humán tagozatos fiúk (F) összpontszáma együtt?","m":"=SZUMHATÖBB(I2:I151;C2:C151;\"humán\";B2:B151;\"F\")","s":"A SZUMHATÖBB-nél az összegzendő tartomány az első."},{"c":"L8","f":"Mi a legjobb összpontszámú jelentkező neve? (Holtversenynél az első.)","m":"=INDEX(A2:A151;HOL.VAN(L6;I2:I151;0))","s":"INDEX és HOL.VAN"}]},
"tamogatas": {"cim":"Támogatás elosztása létszám szerint","adat":[["Tábor","Létszám","Arány","Támogatás (Ft)",null,"Keret (Ft)",5000000],
["Balaton",42,null,null,null,"Kiosztva"],
["Mátra",28,null,null,null,"Eltérés"],
["Drón",15],
["Robot",18],
["Vízitúra",33],
["Zene",24]],"valt":"B2:B7","par":["G1"],"fm":{"C":"%"},"f":[{"c":"C2","f":"Az összes résztvevő mekkora része jár ide?","m":"=B2/SZUM($B$2:$B$7)","s":"saját létszám / összes létszám; a SZUM tartományát rögzítsd!","le":"C7"},{"c":"D2","f":"Mennyi támogatás jut nekik, ezer Ft-ra kerekítve?","m":"=KEREKÍTÉS(C2*$G$1;-3)","s":"KEREKÍTÉS(szám;-3) ezresre kerekít, a keret cellája rögzített.","le":"D7"},{"c":"G2","f":"Mennyi a kiosztott összeg?","m":"=SZUM(D2:D7)","s":"SZUM a D oszlopra"},{"c":"G3","f":"Mennyi marad ki vagy hiányzik? (keret − kiosztva)","m":"=G1-G2","s":"kivonás"}]},
"parkolas": {"cim":"Parkolóház: megkezdett órák","adat":[["Autó","Be","Ki","Perc","Megkezdett óra","Fizetendő","Óradíj",450],
["A",0.3333333333,0.375],
["B",0.3333333333,0.3756944444],
["C",0.4270833333,0.5451388889],
["D",0.4861111111,0.5034722222],
["E",0.5763888889,0.8263888889]],"valt":null,"par":["H1"],"fm":{"B":"t","C":"t"},"f":[{"c":"D2","f":"Hány percig állt itt? Kerekíts egészre!","m":"=KEREKÍTÉS((C2-B2)*24*60;0)","s":"Az idő a nap törtrésze: 24-gyel óra, még 60-nal perc.","le":"D6"},{"c":"E2","f":"Hány megkezdett óra ez?","m":"=KEREK.FEL(D2/60;0)","s":"KEREK.FEL mindig felfelé kerekít.","le":"E6"},{"c":"F2","f":"Mennyit fizet? Az óradíj a H1-ben van.","m":"=E2*$H$1","s":"A H1-et rögzíteni kell.","le":"F6"}]},
"kedvezmeny": {"cim":"Születésnapos kedvezmény","adat":[["Vásárlás (Ft)","Születési dátum","Év","Kedvezmény (Ft)","Fizetendő"],
[12500,39886],
[1890,39754],
[45000],
[8000,27752],
[23990,40360]],"valt":null,"fm":{"B":"d","C":"e"},"f":[{"c":"C2","f":"Mi a születési év? Ha nincs dátum, 0 legyen!","m":"=HA(B2=\"\";0;ÉV(B2))","s":"HA(B2=\"\";0;…), különben ÉV","le":"C6","fm":"e"},{"c":"D2","f":"Mennyi a kedvezmény? Annyi %, ahányadik hónapban született, ha van dátum, és a vásárlás nagyobb az évszámnál. Különben 0.","m":"=HA(ÉS(B2<>\"\";A2>C2);A2*HÓNAP(B2)/100;0)","s":"HA(ÉS(feltétel1;feltétel2);…;0)","le":"D6"},{"c":"E2","f":"Mennyit fizet végül?","m":"=A2-D2","s":"kivonás","le":"E6"}]},
"titius": {"cim":"Bolygók távolsága: Titius–Bode-szabály","adat":[["Bolygó","n","Számított (CSE)","Valódi (CSE)","Eltérés (%)"],
["Vénusz",0,null,0.72],
["Föld",1,null,1],
["Mars",2,null,1.52],
["Ceres",3,null,2.77],
["Jupiter",4,null,5.2],
["Szaturnusz",5,null,9.58],
["Uránusz",6,null,19.2],
["Neptunusz",7,null,30.05]],"valt":"D2:D9","fm":{"E":"%"},"f":[{"c":"C2","f":"Mennyi a távolság a szabály szerint? r = 0,4 + 0,3 · 2ⁿ","m":"=0,4+0,3*2^B2","s":"hatvány: 2^B2","le":"C9"},{"c":"E2","f":"Hány százalékkal tér el a valóditól? (számított / valódi − 1)","m":"=C2/D2-1","s":"Az eredmény százalék formátumú.","le":"E9"}]},
"aruhitel": {"cim":"Mennyibe kerül a „havi 6000”?","adat":[["Telefon ára",150000],
["Hónapok",36],
["Havi részlet",6000],
["Összesen"],
["Többlet"],
["Havi kamat"],
["Éves kamat"],
[],
["Cél (Ft)",1200000],
["Kamat évente",0.02],
["Hónapok",36],
["Havonta félre"]],"valt":null,"fej":0,"par":["B1","B2","B3","B9","B10","B11"],"fm":{"B10":"%","B6":"%","B7":"%"},"f":[{"c":"B4","f":"Mennyit fizetsz összesen?","m":"=B2*B3","s":"hónapok · részlet"},{"c":"B5","f":"Mennyivel több ez az áránál?","m":"=B4-B1","s":"kivonás"},{"c":"B6","f":"Mekkora a havi kamat? A részlet negatív, mert te fizeted.","m":"=RÁTA(B2;-B3;B1)","s":"RÁTA(hónapok;-részlet;ár)"},{"c":"B7","f":"És egy évre?","m":"=B6*12","s":"havi · 12"},{"c":"B12","f":"Mennyit kell havonta félretenni, hogy meglegyen a B9? (Pozitív szám legyen!)","m":"=-RÉSZLET(B10/12;B11;0;B9)","s":"RÉSZLET(havi kamat;hónapok;0;cél), előtte mínusz"}]},
"nyelvtag": {"cim":"Kézzel írt kimutatás: nyelv és tagozat","adat":[["Név","Tagozat","Nyelv1",null,"Nyelv","általános","humán","reál"],
["Ablonczi Zoltán","általános","olasz",null,"francia"],
["Aigner Győző","reál","kínai",null,"kínai"],
["Almási Paulina","általános","német",null,"latin"],
["Ambrózy Erika","általános","spanyol",null,"német"],
["Ambrus Gréti","humán","német",null,"olasz"],
["Babarczy Jenő","reál","orosz",null,"orosz"],
["Balajthy Barnabás","általános","spanyol",null,"spanyol"],
["Bálinth Beáta","reál","spanyol",null,"Összesen"],
["Ballogh Jadviga","reál","kínai"],
["Bársony Lenke","általános","spanyol"],
["Bartha Karolin","humán","spanyol"],
["Bartók Manfréd","reál","francia"],
["Baumgartner Tímea","általános","olasz"],
["Berczeli Jusztina","humán","olasz"],
["Bernáth André","reál","spanyol"],
["Bernáth Medárd","humán","francia"],
["Beszterczei Erik","általános","német"],
["Bocskai Dorián","általános","orosz"],
["Bocskor Edna","humán","német"],
["Bolla Csilla","humán","német"],
["Bonyhádi Lukrécia","humán","francia"],
["Bölcskey Alíz","általános","francia"],
["Brájer Szabrina","reál","olasz"],
["Bujdosó Alexander","reál","francia"],
["Büki Andor","reál","olasz"],
["Czakó Vendel","általános","spanyol"],
["Dabasi Anikó","reál","spanyol"],
["Dallos Eliza","reál","spanyol"],
["Davidovics Katalin","általános","latin"],
["Dibusz Ábel","reál","olasz"],
["Dimitrijevics Ákos","általános","olasz"],
["Dobrosi Lénárt","humán","német"],
["Dohnányi Leila","reál","spanyol"],
["Döme Dezső","reál","francia"],
["Döme Dezső","humán","kínai"],
["Ekhardt Károly","humán","spanyol"],
["Emődi József","reál","spanyol"],
["Engelhardt Norbert","reál","kínai"],
["Erdős Miklós","humán","francia"],
["Estók Ákos","általános","francia"],
["Esztergomi Roland","reál","francia"],
["Faragó Aléna","általános","francia"],
["Fedorcsak Jácint","általános","olasz"],
["Fejszés Oktávia","humán","francia"],
["Filipovics Loránd","általános","kínai"],
["Fodor Jolán","humán","francia"],
["Fonyódi Cecília","általános","francia"],
["Fonyódi Rebeka","reál","német"],
["Fórizs Leonárd","általános","francia"],
["Fördős Verbéna","reál","spanyol"],
["Fried Kármen","általános","spanyol"],
["Fromm Erna","humán","spanyol"],
["Fromm Zakariás","általános","spanyol"],
["Gálik Mária","reál","olasz"],
["Gáspár Kinga","általános","spanyol"],
["Gazda Korinna","humán","spanyol"],
["Gergelyfy Ábel","humán","francia"],
["Gersics Miksa","általános","olasz"],
["Göde Apor","humán","orosz"],
["Göde Szabolcs","általános","francia"],
["Götz Lola","humán","német"],
["Gulácsy Lujza","általános","német"],
["Gulácsy Melánia","reál","francia"],
["Guttenberg Piroska","általános","olasz"],
["Gyetvai Márton","általános","francia"],
["Győrffy Hélia","reál","német"],
["Gyuricza Melánia","általános","olasz"],
["Gyurovics Rezső","reál","orosz"],
["Hadas Elektra","humán","kínai"],
["Hajdú Bence","humán","olasz"],
["Hajós Szonja","reál","német"],
["Hamburger Lívia","általános","francia"],
["Hidvégi Alajos","általános","német"],
["Holics Ákos","általános","spanyol"],
["Holló Mirtill","általános","kínai"],
["Hordós Emil","általános","olasz"],
["Huszti Sámson","általános","német"],
["Jakabfalvy Andrea","általános","spanyol"],
["Kádár Laura","általános","német"],
["Kallus Bíborka","reál","kínai"],
["Kántor Axel","reál","spanyol"],
["Kántor Lipót","reál","francia"],
["Kasparek Endre","reál","spanyol"],
["Kassai André","általános","német"],
["Kiss Leopold","reál","francia"],
["Kiss Leopold","általános","olasz"],
["Kőhegyi Döme","általános","orosz"],
["Körmendi Jakab","általános","francia"],
["Környei Domonkos","általános","spanyol"],
["Kőszegi Anikó","általános","spanyol"],
["Kubovics Gyula","humán","német"],
["Madocsai Klarissza","humán","kínai"],
["Mahrer Izolda","humán","francia"],
["Mahrer Zsombor","humán","olasz"],
["Majoros Alexander","általános","kínai"],
["Maksay Anna","humán","olasz"],
["Mándy Oszkár","reál","kínai"],
["Márki Ildikó","humán","német"],
["Matuska Eszter","általános","spanyol"],
["Matuska Gergely","általános","spanyol"],
["Medve Diána","reál","spanyol"],
["Milenkovics Izabella","humán","német"],
["Monori Lea","humán","olasz"],
["Monori Lea","általános","spanyol"],
["Nógrádi Roland","általános","spanyol"],
["Nyerges Gina","általános","francia"],
["Nyerges Kálmán","reál","német"],
["Nyitrai Róza","általános","orosz"],
["Ónodi Linett","általános","kínai"],
["Ónodi Titusz","általános","olasz"],
["Pákai Belinda","általános","olasz"],
["Pákai Dorotea","humán","német"],
["Papszt Ince","reál","német"],
["Puhala Hugó","reál","orosz"],
["Püspök Gusztáv","általános","német"],
["Rácz Salamon","humán","francia"],
["Radó Gerzson","általános","olasz"],
["Rapcsányi Sámson","reál","kínai"],
["Rátgéber Áron","humán","német"],
["Rudolf Donatella","humán","latin"],
["Simonovics Arianna","humán","kínai"],
["Simonovics Edna","reál","olasz"],
["Skrapits Teodor","humán","spanyol"],
["Szemán Zorka","általános","olasz"],
["Szilassy Kelemen","általános","német"],
["Szilassy Kelemen","reál","olasz"],
["Szilvási Samu","általános","spanyol"],
["Szitás Csaba","reál","kínai"],
["Szlovák Ernesztina","reál","német"],
["Szobi Rita","általános","német"],
["Szokolovics Pál","humán","német"],
["Szolomájen Klaudia","reál","francia"],
["Szőnyi Kolos","általános","francia"],
["Sztojcsev Fruzsina","reál","francia"],
["Taglieber Stella","általános","latin"],
["Tauschler Brúnó","reál","spanyol"],
["Tauschler Hedvig","általános","német"],
["Tauschler Móric","általános","francia"],
["Töröcsik Tivadar","humán","német"],
["Trombitás Izolda","humán","kínai"],
["Tüzkő Valér","általános","francia"],
["Vecsei Csaba","általános","német"],
["Vékony Barna","reál","francia"],
["Virosztek Bella","reál","francia"],
["Wild Róza","reál","francia"],
["Wotticzky Natália","általános","francia"],
["Zágoni Otília","általános","spanyol"],
["Zucker Aurélia","általános","német"],
["Zsupunszki Fedor","általános","kínai"],
["Zsurkán Emánuel","humán","orosz"]],"valt":"B2:C151","f":[{"c":"F2","f":"Hány általános tagozatos választotta a sor nyelvét? Egyetlen képlet kell az egész táblához!","m":"=DARABHATÖBB($C$2:$C$151;$E2;$B$2:$B$151;F$1)","s":"A nyelv az E oszlopban ($E2), a tagozat az 1. sorban (F$1).","le":"H8"},{"c":"F9","f":"Mennyi a tagozat létszáma?","m":"=SZUM(F2:F8)","s":"SZUM oszloponként","le":"H9"}]}
};
