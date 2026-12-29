#!/usr/bin/env python3

mondat = ['Én', 'elmentem', 'a', 'vásárba', 'fél', 'pénzen.']

legrövidebb_szó_hossza = 1000

for szó in mondat:
    if len(szó) < legrövidebb_szó_hossza:
        legrövidebb_szó_hossza = len(szó)

print('A legrövidebb szó', legrövidebb_szó_hossza, 'karakteres.')

        
