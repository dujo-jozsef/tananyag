#!/usr/bin/env python3

állatok = []

with open('allatok.txt') as forrásfájl:
    for sor in forrásfájl:
        sor = sor.strip().split()
        sor[-1] = int(sor[-1])
        állatok.append(sor)

tojásrakó_fajok = ['kacsa', 'liba', 'kakas']
jók = []
rosszak = []
for állat in állatok:
    if állat[1] in tojásrakó_fajok:
        rosszak.append(állat[0])
    else:
        jók.append(állat[0])

print('Rosszak:', ', '.join(rosszak))
print('Jók:', ', '.join(jók))        
