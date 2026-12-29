# 1. Elemezd a program működését!
# 2. Módosítsd úgy a programot, hogy osztályonként különválogatva jelenítse meg a 11.a és 11.b osztályos tanulók első és második féléves osztályzatait, valamint az átlagaikat!

#!/usr/bin/env python3

diakok = []
with open('matek_jegyek.txt') as forras:
    for sor in forras:
      sor = sor.strip().split(', ')
      diak = {}
      diak['név']           = sor[0]
      diak['osztály']       = sor[1]
      osztalyzatok          = sor[2].split()
      diak['elso_felev']    = list(map(int, osztalyzatok))
      osztalyzatok          = sor[3].split()
      diak['masodik_felev'] = list(map(int, osztalyzatok))
      diakok.append(diak)

print()
print('Első féléves osztályzatok')
for tanulo in diakok:
  felevi_atlag = sum(tanulo['elso_felev']) / len(tanulo['elso_felev'])
  print()
  print("Név:", tanulo['név'])
  print("Osztályzatok:",tanulo['elso_felev'])
  print("Félévi átlag:",felevi_atlag)