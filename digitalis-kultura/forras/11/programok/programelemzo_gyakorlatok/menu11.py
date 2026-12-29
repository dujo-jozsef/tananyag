# 1. Elemezd a program működését!
# 2. Bővítsd úgy a programot, hogy bekérje a listázandó tanulók osztályát, és csak az adott osztály diákjait jelenítse meg! Az osztály ellenőrzéséhez készíts külön tagfüggvényt!

#!/usr/bin/env python3

class Tanulo:
  def __init__(self, nev, osztaly, szul_ev):
      self.nev     = nev
      self.osztaly = osztaly
      self.szul_ev = int(szul_ev)
    
  def kor(self, ev):
    return int(ev) - self.szul_ev

  
Tanulok = []

with open('tanulok.txt') as forrásfájl:
    for sor in forrásfájl:
      sor=sor.strip().split(', ')
      tanulo = Tanulo(sor[0], sor[1], int(sor[2]))
      Tanulok.append(tanulo)

akt_ev = input('Milyen évet írunk? ')
print()
print('A tanulók kora')
print()
for tanulo in Tanulok:
  print(tanulo.nev ,': ', tanulo.kor(akt_ev),'év', tanulo.osztaly)
