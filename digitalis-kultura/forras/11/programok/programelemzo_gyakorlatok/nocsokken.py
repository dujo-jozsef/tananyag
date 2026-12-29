# 1. Elemezd a program működését!
# 2. Egészítsd ki úgy a programot, hogy a "valtozas" nevű listába egy-egy szóval jelezze az adatok csökkenését és egyenlőségét! is!
# 3. Hány esetben csökkent a beolvasott szám értéke az előzőhöz képest? Írasd ki a helyes megoldást!

#!/usr/bin/env python3

sorok    = []
adatok   = []
valtozas = []

forras = open('bevetelek.txt')
for sor in forras:
  sor = sor.strip( )
  sorok.append(sor)
forras.close( )

for adat_str in sorok: 
  adat_tmb = adat_str.split(", ")
  for adat in adat_tmb:
    adatok.append(int(adat))   
print('Az adatok:')    
print(adatok)

for index in range(1, len(adatok)):
  if adatok[index] < adatok[index-1]: 
    valtozas.append("növekszik")
print('') 
print('A változások:')    
print(valtozas)