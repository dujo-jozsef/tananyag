#!/usr/bin/env python3

előrejelzések = {'hétfő': 19, 'kedd': 23, 'szerda': 26,
                 'csütörtök': 27, 'péntek': 19,
                 'szombat': 18, 'vasárnap': 18}

hőségriadós_napok = []
for nap in előrejelzések:
    if előrejelzések[nap] > 25:
        hőségriadós_napok.append(nap)

print('Hőségriadós napok:', ', '.join(hőségriadós_napok))
    



