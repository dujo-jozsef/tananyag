# 1. Elemezd a program működését!
# 2. Egészítsd ki úgy a programot, hogy az beolvassa és megjelenítse az eredmenyek_2.txt fájl tartalmát!
# 3. Írasd ki a képernyőre az 1000-nél több pontot elérő tanulók számát! Mindkét fájl tartalmát vedd figyelembe!

#!/usr/bin/env python3

eredmenyek = []
forras = open('eredmenyek_1.txt')
for sor in forras:
  sor = sor.strip( )
  eredmenyek.append(sor)
forras.close( )

for versenyzo in eredmenyek: 
  adatok = versenyzo.split(", ")
  print(f'név: {adatok[0]}  város: {adatok[1]}  pontszám: {adatok[2]}')