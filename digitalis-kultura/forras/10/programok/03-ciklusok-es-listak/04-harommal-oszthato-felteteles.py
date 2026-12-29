#!/usr/bin/env python3

eleje = input('Honnan induljunk? ')
eleje = int(eleje)
vége = input('Meddig számoljunk el? ')
vége = int(vége)
osztó = input('Hánnyal osztható számokat keresünk? ')
osztó = int(osztó)
ennyi_ilyen_van = 0

szám = eleje
while szám <= vége:
    if szám % osztó == 0:
        print('A', szám, 'osztható ezzel:', osztó)
        ennyi_ilyen_van = ennyi_ilyen_van + 1
    szám = szám + 1

print(ennyi_ilyen_van, 'ilyen számot találtam.')
        

