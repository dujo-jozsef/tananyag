#!/usr/bin/env python3

hiányzók = [[3, 4, 0, 0, 1],
            [2, 3, 0, 0, 0],
            [4, 3, 2, 3, 4],
            [0, 0, 1, 0, 0]]
# Volt-e olyan hét, amikor ötnél kevesebb hiányzás volt?
# megoldás elöltesztelõ ciklussal
index = 0
while index < len(hiányzók) and sum(hiányzók[index]) >= 5:
    index += 1
if index < len(hiányzók):
    print('Volt ötnél kevesebb hiányzás.')
else:
    print('Nem volt ötnél kevesebb hiányzás.')

# megoldás bejárós ciklussal
for hét in hiányzók:
    if sum(hét) < 5:
        print('Volt ötnél kevesebb hiányzás.')
        break
else:
    print('Nem volt ötnél kevesebb hiányzás.')

