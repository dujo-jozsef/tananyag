#!/usr/bin/env python3

oltások = {'hétfő': 8, 'kedd': 14, 'szerda': 2, 'csütörtök': 3, 'péntek':13}
#Melyik napon oltotta be a legkevesebb állatot az állatorvos?
legkevesebb_nap = None
legkevesebb_szám = 100000
for nap, szám in oltások.items():
    if szám < legkevesebb_szám:
        legkevesebb_nap = nap
        legkevesebb_szám = szám
print('A legkevesebb kutya ezen a napon kapott oltást:', legkevesebb_nap)
