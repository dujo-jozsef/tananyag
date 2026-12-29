#!/usr/bin/env python3

osztály = [['Noémi', 'l', 15, 'noemi@hipp.hopp'],
           ['Dezső', 'f', 17, 'dezso2@nyikk.nyekk'],
           ['Gizella', 'l', 16, 'gizi@pikk.pakk'],
           ['Edömér', 'f', 16, 'edo@itt.ott']]

lányok = 0
for tag in osztály:
    if tag[1] == 'l':
        lányok += 1

if lányok > len(osztály) - lányok:
    print('A lányok vannak többen.')
elif lányok < len(osztály) - lányok:
    print('A fiúk vannak többen.')
else:
    print('A fiúk pont annyian vannak, mint a lányok.')
