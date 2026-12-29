#!/usr/bin/env python3

bevételek = [1,5,2,3,4]

legtöbb = 0
for bevétel in bevételek:
    if bevétel > legtöbb:
        legtöbb = bevétel
print('A legjobb fuvar', legtöbb, 'piculát ért.')
