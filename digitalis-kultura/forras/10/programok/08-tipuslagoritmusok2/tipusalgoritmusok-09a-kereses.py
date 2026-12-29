#!/usr/bin/env python3

bevételek = [1,5,2,3,4]

vanilyen = False
holvan = None
for index in range(len(bevételek)):
    if bevételek[index] == 5:
        vanilyen = True
        holvan = index
        break
if vanilyen:
    print('Az ötpiculás fuvar sorszáma:', holvan + 1)
else:
    print('Nincs ötpiculás fuvar.')
