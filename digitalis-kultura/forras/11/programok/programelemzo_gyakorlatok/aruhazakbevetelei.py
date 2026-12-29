# 1. Elemezd a program működését!
# 2. Bővítsd úgy a programot, hogy megjelenítse mindkét évben a legjobban teljesítő áruház nevét! 
# 3. Minden adatot jeleníts meg a két évre összesített formában is!

#!/usr/bin/env python3

aruhazak = []

forras = open('aruhazak_bevetelei.txt')
for sor in forras: 
  sor = sor.strip().split(', ')
  aruhaz = {}
  aruhaz['áruház']  = sor[0]
  bevetelek         = sor[1].split()
  aruhaz['2020']    = list(map(int, bevetelek))
  bevetelek         = sor[2].split()
  aruhaz['2021']    = list(map(int, bevetelek))
  aruhazak.append(aruhaz)   
forras.close( )

for uzlet in aruhazak:
  print()
  print(uzlet['áruház'])
  print('Összbevétel 2020-ban:',sum(uzlet['2020']),'eFt')
  print('Összbevétel 2021-ben:',sum(uzlet['2021']),'eFt')