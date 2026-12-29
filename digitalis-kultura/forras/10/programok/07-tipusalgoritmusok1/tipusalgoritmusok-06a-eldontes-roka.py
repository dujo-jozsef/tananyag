#!/usr/bin/env python3

libák = [1,5,2,3,4]

vanilyen = False
for liba in libák:
    if liba >= 3:
        vanilyen = True        
        break
if vanilyen:
    print('Van legalább egy háromkilós liba.')
