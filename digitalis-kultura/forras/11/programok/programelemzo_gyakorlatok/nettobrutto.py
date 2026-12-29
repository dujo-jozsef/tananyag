# 1. Elemezd a program működését!
# 2. Egészítsd ki úgy a programot, hogy megjelenítse a bruttó árakat is (nettó + áfa)!
# 3. Írasd ki a képernyőre, hogy összesen mennyi áfát kellett befizetnie a kereskedőnek a bevételei után!

#!/usr/bin/env python3

sorok            = []
netto_bevetelek  = []
afak             = []
brutto_bevetelek = []

forras = open('bevetelek.txt')
for sor in forras:
  sor = sor.strip( )
  sorok.append(sor)
forras.close( )

for netto_str in sorok: 
  netto_arr = netto_str.split(", ")
  for netto in netto_arr:
    netto_bevetelek.append(int(netto))
    afak.append(int(netto)*0.27)

index = 0
while index < len(netto_bevetelek):
  print(f'Nettó: {netto_bevetelek[index]}  áfa: {int(afak[index])}')
  index += 1