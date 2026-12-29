#!/usr/bin/env python3

hónapok_napjai = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

#mindig használható megoldás
legrövidebb = 32
for hónap in hónapok_napjai:
    if hónap < legrövidebb:
        legrövidebb = hónap
print('A legrövidebb hónap', legrövidebb, 'napos.')

#egyszerû megoldás:
legrövidebb = min(hónapok_napjai)
print('A legrövidebb hónap', legrövidebb, 'napos.')

