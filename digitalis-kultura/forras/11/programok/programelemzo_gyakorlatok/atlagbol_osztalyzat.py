# 1. Elemezd a program működését!
# 3. Írasd ki a tanulók év végi osztályzatait is! A teljes tanév összes osztályzatát vedd figyelembe!

#!/usr/bin/env python3

def osztalyoz(jegyek):
  osztalyzat = sum(jegyek) / len(jegyek)
  return round(osztalyzat)
  
class Tanulo:
  def __init__(self, adatsor):
    adatok = adatsor.strip().split(', ')
    self.nev           = adatok[0]
    self.osztaly       = adatok[1]
    self.felev1jegyek  = list(map(int, adatok[2].split()))
    self.felev2jegyek  = list(map(int, adatok[3].split()))
    
Tanulok = []

with open('matek_jegyek_1.txt') as forras:
  for sor in forras:
    tanulo = Tanulo(sor)
    Tanulok.append(tanulo)

for tanulo in Tanulok:
  print()
  print(tanulo.nev)
  print('Első félév: ',osztalyoz(tanulo.felev1jegyek))


