#!/usr/bin/env python3

állatok = []
forrásfájl = open('allatok.txt')
for sor in forrásfájl:
    sor = sor.strip()
    állatok.append(sor)
forrásfájl.close()

for állat in állatok:
    print(állat)
