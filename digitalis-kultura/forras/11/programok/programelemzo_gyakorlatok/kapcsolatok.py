# Elemezd a program működését!
# Egészítsd ki úgy, hogy 
# a. a felhasználó az L betű megadásával kilistázhassa a bevitt neveket;
# b. az ismerősök nevei és telefonszámai mellett tárolja el a címüket is;
# c. kisbetűkkel is elérhetők legyenek az egyes funkciók!

#!/usr/bin/env python3

kapcsolatok = []
funkcio     = None

def kapcsolatok_beker():
  nev     = input('Mi a neve? ')
  telefon = input('A telefonszáma? ')
  szotar  = {'nev': nev, 'telefon': telefon}
  return szotar

def kapcsolatok_kiir(szemelyek):
  for szemely in szemelyek:
    print(szemely['nev'], ': ', szemely['telefon'], sep='')

while funkcio != 'K':
  print('')
  print('LEHETŐSÉGEK')
  funkcio = input('K=Kilépés; B=Bevitel; L=Lista ')    
  if funkcio == 'B':
    kapcsolatok.append(kapcsolatok_beker())

print('A végleges lista')
kapcsolatok_kiir(kapcsolatok)
