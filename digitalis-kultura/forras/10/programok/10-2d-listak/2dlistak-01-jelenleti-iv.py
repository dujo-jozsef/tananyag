#!/usr/bin/env python3

ív = [[1, 1, 1, 1, 1],
      [1, 1, 1, 1, 0],
      [1, 1, 0, 0, 0],
      [0, 1, 1, 1, 1]]

for vonós in ív:
    for nap in vonós:
        if nap == 1:
            print('itt', ' ', sep='', end='')
        else:
            print('otthon', ' ', sep='', end='')
    print()
    
        


