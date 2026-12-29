# 1. Elemezd a program működését!
# 2. Módosítsd úgy a programot, hogy csak akkor lépjen ki a ciklusból, ha a tippelt számok közül legalább kettő szerepel a lottószámok között!
# 3. Jelenítsd meg, hogy hányszor kellett tippelni ahhoz, hogy a két találat sikerüljön!


#!/usr/bin/env python3

import random

lottoszamok = [5, 13, 29, 41, 67]
tippek      = []
talalatok   = []

print('Lottó számok: ',lottoszamok)

def dobas():
  tippek = []
  tippek.append(random.randint(1, 90))
  tippek.append(random.randint(1, 90))
  tippek.append(random.randint(1, 90))
  tippek.append(random.randint(1, 90))
  tippek.append(random.randint(1, 90))
  return tippek

while 0 == len(talalatok):
  tippek = dobas()
  print(tippek)
  for szam in lottoszamok:
    if szam in tippek:
      talalatok.append(szam)

print(talalatok)
