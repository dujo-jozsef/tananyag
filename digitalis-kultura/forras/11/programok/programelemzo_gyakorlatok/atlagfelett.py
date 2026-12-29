# Elemezd a program működését!
# Egészítsd ki úgy a programot, hogy megjelenítse a 2021-es év bevételeit, legjobb hónapjának sorszámát és a jó napok darabszámát is!
# Írasd ki mindkét év nagyon gyenge hónapjainak darabszámát, amikor a bevétel az éves átlag felénél nem volt nagyobb!

#!/usr/bin/env python3

bevetelek_2020 = [11, 8, 13, 21, 6, 9, 17, 23, 20, 7, 29, 28]
bevetelek_2021 = [9, 10, 15, 14, 8, 11, 17, 21, 19, 12, 24, 26]
honap          = 0
eves_bevetel   = 0

for bevetel in bevetelek_2020:
  honap += 1
  eves_bevetel += eves_bevetel + bevetel
  print(f'{honap}. hónap bevétele: {bevetel} eFt')

print(f'2020. összes bevétele: {eves_bevetel} eFt')