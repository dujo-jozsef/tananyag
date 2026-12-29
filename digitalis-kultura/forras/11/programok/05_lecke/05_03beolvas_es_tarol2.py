#!/usr/bin/env python3

állatok = []

with open('allatok.txt') as forrásfájl:
    for sor in forrásfájl:
        sor = sor.strip()
        állatok.append(sor)

for állat in állatok:
    print(állat)
