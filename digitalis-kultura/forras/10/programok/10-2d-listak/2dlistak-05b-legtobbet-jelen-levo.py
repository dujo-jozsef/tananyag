#!/usr/bin/env python3

ív = [[1, 1, 1, 1, 0],
      [1, 1, 1, 1, 1],
      [1, 1, 0, 0, 0],
      [0, 1, 1, 1, 1]]

vonósok_jelenlétei = []
for vonós in ív:
    vonós_jelenléte = sum(vonós)
    vonósok_jelenlétei.append(vonós_jelenléte)

sorszám = vonósok_jelenlétei.index(max(vonósok_jelenlétei))

print('A(z) ', sorszám+1, '. vonós volt a legtöbbet jelen.', sep='') 
        


