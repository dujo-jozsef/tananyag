# 1. Elemezd a program működését!
# 2. Készíts függvényeket, amelyek visszaadják az áruházak átlagos, legkisebb és legnagyobb bevételeit! A program ezeket az értékeket is jelenítse meg az áruházak nevei alatt!

#!/usr/bin/env python3

def osszbevetel(vasarlas,bolt):
  ossz = 0
  for adatok in vasarlas:
    if adatok['Áruház'] == bolt:
      ossz += int(adatok['Étrék'])
  return ossz

vasarlasok = []
sor_tmb    = []
aruhazak   = []

forras = open('vasarlasok.txt')
for sor in forras: 
  sor_tmb = sor.strip( ).split(", ")  
  szotar = {'Név': sor_tmb[0], 'Áruház': sor_tmb[1], 'Étrék':int(sor_tmb[2])} 
  if aruhazak.count(sor_tmb[1]) == 0:
    aruhazak.append(sor_tmb[1])
  vasarlasok.append(szotar)   
forras.close( )

for aruhaz in aruhazak: 
  print() 
  print(aruhaz, 'adatai')   
  print('összes bevétel:',osszbevetel(vasarlasok,aruhaz),'Ft')