#!/usr/bin/env python3

hiányzók = [[3, 4, 0, 0, 1],
            [2, 3, 0, 0, 0],
            [4, 3, 2, 3, 4],
            [0, 0, 1, 0, 0]]
#Hányadik héten volt egyetlen hiányzó?
heti_hiányzások = []

for hét in hiányzók:
    heti_hiányzások.append(sum(hét))

print('Egyetlen hiányzó a(z) ', heti_hiányzások.index(1)+1, '. héten volt.', sep='')
