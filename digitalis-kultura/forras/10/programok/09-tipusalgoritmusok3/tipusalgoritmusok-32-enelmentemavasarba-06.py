#!/usr/bin/env python3

mondat = ['Én', 'elmentem', 'a', 'vásárba', 'fél', 'pénzen.']

van_nagy_kezdőbetűs = False
hol_van = None
for index in range(len(mondat)):
    if mondat[index][0].isupper():
        van_nagy_kezdőbetűs = True
        hol_van = index
        
if van_nagy_kezdőbetűs:
    print('A(z) ', hol_van+1,
          '. szó kezdődik nagy betűvel.', sep='')
        
