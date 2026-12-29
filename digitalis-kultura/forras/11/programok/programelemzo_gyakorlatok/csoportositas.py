# 1. Elemezd a program működését!
# 2. Gyűjtsd külön listákba az átlagos, a gyengébb és a budapesti versenyzők neveit! Az átlagos versenyzők 900-nál kevesebb, de 500 pontnál többet értek el. A gyengébbek maximum 500 pontot. 
# 3. A program az új listák tartalmát is jelenítse meg!

#!/usr/bin/env python3

erosek      = []
atlagosak   = []
gyengebbek  = []
budapestiek = []

eredmenyek = []
forras = open('eredmenyek_1.txt')
for sor in forras:
  sor = sor.strip( )
  eredmenyek.append(sor)
forras.close( )

print('Az összes versenyző')
for versenyzo in eredmenyek:   
  adatok = versenyzo.split(", ")
  print(f'név: {adatok[0]}  város: {adatok[1]}  pontszám: {adatok[2]}')
  if int(adatok[2]) >= 900:
    erosek.append(adatok[0])

print()
print('Az erősek:')
print(erosek)