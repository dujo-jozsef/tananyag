#!/usr/bin/env python3

bevételek = [3, 8, 10, 19.35, -6, 5.1, 9, 20]

van_több_mint_10 = False
hol_van = 0
for index in range(len(bevételek)):
    if bevételek[index] > 10:
        van_több_mint_10 = True
        hol_van = index
        break

if van_több_mint_10:
    print('Az első tíz fontnál többet fizető vendég a(z) ',
          hol_van+1, '. vendég.', sep='')
        
