#!/usr/bin/env python3

osztály = {'Noémi': {'nem': 'l', 'kor': 15},
           'Dezső': {'nem': 'f', 'kor': 17},
           'Gizella': {'nem': 'l', 'kor': 16},
           'Edömér': {'nem': 'f', 'kor': 16}}

lányok = 0
for tag in osztály:
    if osztály[tag]['nem'] == 'l':
        lányok += 1

if lányok > len(osztály) - lányok:
    print('A lányok vannak többen.')
elif lányok < len(osztály) - lányok:
    print('A fiúk vannak többen.')
else:
    print('A fiúk pont annyian vannak, mint a lányok.')
