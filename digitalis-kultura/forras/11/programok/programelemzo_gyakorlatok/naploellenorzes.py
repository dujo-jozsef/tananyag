# 1. Elemezd a program működését!
# 3. Írasd ki a képernyőre azoknak a tanulóknak a neveit, akik egy (akár az első, akár a második) félévben nem szereztek legalább öt osztályzatot!

#!/usr/bin/env python3

class Tanulo:
  def __init__(self, nev, osztaly, felev1, felev2):
    self.nev           = nev
    self.osztaly       = osztaly
    self.felev1jegyek  = list(map(int, felev1.split()))
    self.felev2jegyek  = list(map(int, felev2.split()))
    
Tanulok = []

with open('matek_jegyek_1.txt') as forras:
  for sor in forras:
    sor = sor.strip().split(', ')
    tanulo = Tanulo(sor[0], sor[1], sor[2], sor[3])
    Tanulok.append(tanulo)

for tanulo in Tanulok:
  print()
  print(tanulo.nev)
  print('Első féléves jegyek száma:   ',len(tanulo.felev1jegyek))
  print('Második féléves jegyek száma:',len(tanulo.felev2jegyek))


