#!/usr/bin/env python3

libák = [1,5,2,3,4]

rókának_jut = 0
for liba in libák:
    if liba <= 3:
        rókának_jut += liba
print('A rókának', rókának_jut, 'kilónyi liba marad.')
