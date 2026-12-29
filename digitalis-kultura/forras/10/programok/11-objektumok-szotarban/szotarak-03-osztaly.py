#!/usr/bin/env python3

osztály = [{'név': 'Noémi', 'nem': 'l', 'kor': 15},
           {'név': 'Dezső', 'nem': 'f', 'kor': 17},
           {'név': 'Gizella', 'nem': 'l', 'kor': 16},
           {'név': 'Edömér', 'nem': 'f', 'kor': 16}]

for tag in osztály:
    if tag['név'] == 'Dezső':
        print(tag['kor'])
