#!/usr/bin/env python3

állatok = []

with open('allatok.txt') as forrásfájl:
    for sor in forrásfájl:
        sor = sor.strip().split()
        sor[-1] = int(sor[-1])
        állatok.append(sor)

tojásrakó_fajok = ['kacsa', 'liba', 'kakas']
tojásrakók_nevei = []

for állat in állatok:
    if állat[1] in tojásrakó_fajok:
        tojásrakók_nevei.append(állat[0])

print('Tojásrakó fajhoz tartozik:', ', '.join(tojásrakók_nevei))
        
