#!/usr/bin/env python3

hónapok_napjai = [31,28,31,30,31,30,31,31,30,31,30,31]

# egyszerű megoldás:
print('A(z) ', hónapok_napjai.index(28)+1, '. hónap 28 napos.', sep='')

# mindig használható megoldások
#  elöltesztelő ciklussal
index = 0
while hónapok_napjai[index] != 28:
    index += 1
print('A(z) ', index+1, '. hónap 28 napos.', sep='')

#  bejárós ciklussal
for index in range(len(hónapok_napjai)):
    if hónapok_napjai[index] == 28:
        break
print('A(z) ', index + 1, '. hónap 28 napos.', sep='')

#  bejárós ciklussal, az indexeket és az értékeket egyszerre bejárva
for index, nap in enumerate(hónapok_napjai):
    if nap == 28:
        break
print('A(z) ', index + 1, '. hónap 28 napos.', sep='')
