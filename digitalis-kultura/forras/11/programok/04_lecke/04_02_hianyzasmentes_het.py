#!/usr/bin/env python3

hiányzók = [[3, 4, 0, 0, 1],
            [2, 3, 0, 0, 0],
            [4, 3, 2, 3, 4],
            [0, 0, 1, 0, 0]]
# Volt-e olyan hét, amikor nem volt hiányzó?
# megoldás elöltesztelõ ciklussal
index = 0
hossz = len(hiányzók)
while index < hossz and sum(hiányzók[index]) != 0:
    index += 1
if index < hossz:
    print('Volt hiányzásmentes hét.')
else:
    print('Nem volt hiányzásmentes hét.')

# megoldás bejárós ciklussal
for hét in hiányzók:
    if sum(hét) == 0:
        print('Volt hiányzásmentes hét.')
        break
else:
    print('Nem volt hiányzásmentes hét.')
