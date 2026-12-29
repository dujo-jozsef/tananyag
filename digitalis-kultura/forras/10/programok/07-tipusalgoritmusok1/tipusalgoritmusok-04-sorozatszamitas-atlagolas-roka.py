#!/usr/bin/env python3

libák = [1,5,2,3,4]

rókának_jut = 0
darab = 0
for liba in libák:
    if liba <= 3:
        rókának_jut += liba
        darab += 1
        
print('A róka libái átlagosan', rókának_jut/darab, 'kilósak.')
