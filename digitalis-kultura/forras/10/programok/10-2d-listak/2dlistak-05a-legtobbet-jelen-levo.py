#!/usr/bin/env python3

ív = [[1, 1, 1, 1, 0],
      [1, 1, 1, 1, 1],
      [1, 1, 0, 0, 0],
      [0, 1, 1, 1, 1]]

sorszám = None
legnagyobb = 0

for index in range(len(ív)):
    vonós_jelenléte = sum(ív[index])
    if vonós_jelenléte > legnagyobb:
        legnagyobb = vonós_jelenléte
        sorszám = index
            
print('A(z) ', sorszám+1, '. vonós volt a legtöbbet jelen.', sep='') 
        


