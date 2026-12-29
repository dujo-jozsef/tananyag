#!/usr/bin/env python3

oltások = {'hétfő': 8, 'kedd': 14, 'szerda': 2, 'csütörtök': 3, 'péntek':1}
#Volt-e olyan nap, amikor legalább tíz kutyát oltott be a doki?
volt = False
for szám in oltások.values():
    if szám >= 10:
        volt = True
if volt:
    print('Volt legalább tízkutyás nap.')

