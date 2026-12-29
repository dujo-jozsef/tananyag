# 1. Elemezd a program működését!
# 2. Bővítsd úgy a programot, hogy megjelenítse a 2004-ben született tanulók neveit és osztályát! 

#!/usr/bin/env python3

class Tanulo:
    def __init__(self, nev, osztaly, kor):
        self.nev     = nev
        self.osztaly = osztaly
        self.kor     = kor

Tanulok = []

with open('tanulok.txt') as forrásfájl:
    for sor in forrásfájl:
      sor=sor.strip().split(', ')
      tanulo = Tanulo(sor[0], sor[1], int(sor[2]))
      Tanulok.append(tanulo)

print()
print('A 11.a osztály tanulói')
for tanulo in Tanulok:
    if tanulo.osztaly == '11.a':
        print(' - ',tanulo.nev)