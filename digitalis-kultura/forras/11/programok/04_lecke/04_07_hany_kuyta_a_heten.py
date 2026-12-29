#!/usr/bin/env python3

oltások = {'hétfő': 8, 'kedd': 14, 'szerda': 2, 'csütörtök': 3, 'péntek':1}
#Hány kutyát oltott be a héten az állatorvos?
összes = 0
for szám in oltások.values():
    összes += szám
print('A héten', összes, 'kutya kapott oltást.')
