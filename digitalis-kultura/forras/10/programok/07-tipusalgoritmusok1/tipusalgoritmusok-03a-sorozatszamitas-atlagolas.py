#!/usr/bin/env python3

bevételek = [1,5,2,3,4]

összes = 0
darab = 0
for bevétel in bevételek:
    összes += bevétel
    darab += 1
print('Az átlagos bevétel:', összes/darab, 'picula.')
