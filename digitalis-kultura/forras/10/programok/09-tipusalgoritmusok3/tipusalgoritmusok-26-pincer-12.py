#!/usr/bin/env python3

bevételek = [3, 8, 10, 19.35, -6, 5.1, 9, 20]

vendégek = 0

for bevétel in bevételek:
    if bevétel > 0:
        vendégek += 1

print('A pincér', round(vendégek/2, 2 ), 'font fizetést kap.')

        
