#!/usr/bin/env python3

hónapok_napjai = [31,28,31,30,31,30,31,31,30,31,30,31]

#mindig használható megoldás
napok_száma = 0
for hónap in hónapok_napjai:
    napok_száma += hónap
print(napok_száma)

#egyszerű megoldás:
napok_száma = sum(hónapok_napjai)
print(napok_száma)    
