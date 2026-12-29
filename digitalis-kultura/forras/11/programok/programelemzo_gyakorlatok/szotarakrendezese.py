# 1. Elemezd a program működését!
# 2. Bővítsd úgy a programot, hogy a bevételeket is megjelenítse csökkenő sorrendben! A bevételek után csak a vásárlók neveit írasd ki!

#!/usr/bin/env python3

vasarlasok = []
sor_tmb    = []
aruhazak   = []

def csere(teljes_lista,index1,index2):
  temp                 = teljes_lista[index1]
  teljes_lista[index1] = teljes_lista[index2]
  teljes_lista[index2] = temp

forras = open('vasarlasok.txt')
for sor in forras: 
  sor_tmb = sor.strip( ).split(", ")  
  szotar = {'Név': sor_tmb[0], 'Áruház': sor_tmb[1], 'Étrék':int(sor_tmb[2])}   
  vasarlasok.append(szotar)   
forras.close( )

for i in range(len(vasarlasok)-1):
  for j in range(i+1,len(vasarlasok)):
    if vasarlasok[i]['Áruház'] > vasarlasok[j]['Áruház']:
      csere(vasarlasok,i,j)

for alkalom in vasarlasok:    
  print(alkalom['Áruház'],'- bevétel:',alkalom['Étrék'],'Ft')