#!/usr/bin/env python3

állatok = []

with open('allatok.txt') as forrásfájl:
    for sor in forrásfájl:
        sor = sor.strip().split()
        állatok.append(sor)

print(állatok)
