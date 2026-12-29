#!/usr/bin/env python3

állatok = []

forrásfájl = open('allatok.txt')
for sor in forrásfájl:
    sor = sor.strip().split()
    szótár = {'név': sor[0],
              'fajta': sor[1],
              'kor': int(sor[2])}
    állatok.append(szótár)
forrásfájl.close()

legöregebb = állatok[0]
for állat in állatok:
    if állat['kor'] > legöregebb['kor']:
        legöregebb = állat

célfájl = open('oreg.txt', 'w')
print(legöregebb['név'], legöregebb['fajta'], file=célfájl)
célfájl.close()
