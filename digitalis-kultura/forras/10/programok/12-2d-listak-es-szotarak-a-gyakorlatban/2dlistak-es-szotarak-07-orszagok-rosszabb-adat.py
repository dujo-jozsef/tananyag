#!/usr/bin/env python3

def volt_e_csökkenés(számok):
    for index in range(1,len(számok)):
        if számok[index] < számok[index-1]:
            return True
    return False


országok = {'Franciaország': [5000, 6500, 15000, 58805],
            'Németország': [3000, 3500, 12000, 82029],
            'Olaszország': [7000, 5000, 10500, 57592],
            'Nagy-Britannia': [800, 2000, 3942, 59237]}

for ország in országok:
    if volt_e_csökkenés(országok[ország]):
        print(ország, '-ban volt ilyen.')
