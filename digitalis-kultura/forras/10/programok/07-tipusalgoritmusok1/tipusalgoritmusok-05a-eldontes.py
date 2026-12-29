#!/usr/bin/env python3

bevételek = [1,5,2,3,4]

vanilyen = False
for bevétel in bevételek:
    if bevétel == 5:
        vanilyen = True        
        break
if vanilyen:
    print('Van ötpiculás bevétel.')
