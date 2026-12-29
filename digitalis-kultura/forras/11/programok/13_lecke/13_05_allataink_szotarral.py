#!/usr/bin/env python3

állatok = []
with open('allatok.txt') as forrásfájl:
    for sor in forrásfájl:
        sor = sor.strip().split()
        állat = { 'név': sor[0], 'faj': sor[1], 'kor': int(sor[2]) }
        állatok.append(állat)

for állat in állatok:
    if állat['faj'] == 'malac':
        print(állat['név'])

        
