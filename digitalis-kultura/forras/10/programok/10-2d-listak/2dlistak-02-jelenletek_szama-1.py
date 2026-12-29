#!/usr/bin/env python3

ív = [[1, 1, 1, 1, 0],
      [1, 1, 1, 1, 1],
      [1, 1, 0, 0, 0],
      [0, 1, 1, 1, 1]]

adagok = 0
for vonós in ív:
    for nap in vonós:
        if nap == 1:
            adagok += 1  #vagy adagok = adagok + 1
print('Összesen', adagok, 'adagot kell fizetni pénteken.') 
        


