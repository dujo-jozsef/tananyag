# 1. Elemezd a program működését!
# 2. Egészítsd ki úgy a programot, hogy az eredmenyek_2.txt fájlban található döntős versenyzők adatait is mentse a dontosok.txt fájlba! A döntőbe kerül minden versenyző, aki 970 pontnál jobb eredményt ért el.
# 3. Mentsd el a döntőbe került budapesti versenyzők adatait a budapesti_donto.txt fájlba!

#!/usr/bin/env python3

eredmenyek = []
forras = open('eredmenyek_1.txt')
for sor in forras:
  sor = sor.strip( )
  eredmenyek.append(sor)
forras.close( )

cel = open('dontosok.txt', 'w')
for versenyzo in eredmenyek: 
  adatok = versenyzo.split(", ")
  if int(adatok[2]) > 970:
    print(versenyzo, file=cel)
    print(f'név: {adatok[0]}  város: {adatok[1]}  pontszám: {adatok[2]}')
cel.close( )