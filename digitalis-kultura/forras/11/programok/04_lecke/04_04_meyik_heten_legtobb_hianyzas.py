#!/usr/bin/env python3

hiányzók = [[3, 4, 0, 0, 1],
            [2, 3, 0, 0, 0],
            [4, 3, 2, 3, 4],
            [0, 0, 1, 0, 0]]
#Hányadik héten volt a legtöbb hiányzás?
heti_hiányzások = []

for hét in hiányzók:
    heti_hiányzások.append(sum(hét))

legtöbb = max(heti_hiányzások)
print('A(z) ', heti_hiányzások.index(legtöbb)+1, '. héten volt a legtöbb hiányzás.', sep='')
