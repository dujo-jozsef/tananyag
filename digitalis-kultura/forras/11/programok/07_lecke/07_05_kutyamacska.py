#!/usr/bin/env python3

állatok = []

with open('allatok.txt') as forrásfájl:
    for sor in forrásfájl:
        sor = sor.strip().split()
        sor[-1] = int(sor[-1])
        állatok.append(sor)

veszettség = []
parvo = []

for állat in állatok:
    if állat[1] == 'kutya' or állat[1] == 'macska':
        veszettség.append(állat[0])
    if állat[1] == 'kutya':
        parvo.append(állat[0])

print('Veszettség ellen kap oltást:', ', '.join(veszettség))
print('Parvovírus ellen kap oltást:', ', '.join(parvo))
    
