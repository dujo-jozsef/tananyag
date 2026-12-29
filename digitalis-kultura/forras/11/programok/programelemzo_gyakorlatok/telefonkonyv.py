# 1. Elemezd a program működését!
# 2. Bővítsd úgy a programot, hogy a "Tanulo" objektum a telefonkonyv.txt nevű fájlban található e-mail-címeket is külön változóba tárolja!
# 3. Írasd ki a tanulók telefonszámai után az e-mail-címeiket is!

#!/usr/bin/env python3

class Tanulo:
    def __init__(self, nev, telefon):
        self.nev     = nev
        self.telefon = telefon

Tanulok = []

with open('telefonkonyv.txt') as forrásfájl:
    for sor in forrásfájl:
      sor=sor.strip().split(', ')
      tanulo = Tanulo(sor[0], sor[1])
      Tanulok.append(tanulo)

print()
print('Telefonszámok')
for tanulo in Tanulok:
    print(tanulo.nev,' - ',tanulo.telefon)