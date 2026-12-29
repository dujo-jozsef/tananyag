állatok = []

with open('allatok.txt') as forrásfájl:
    for sor in forrásfájl:
        sor = sor.strip().split()
        szótár = {'név': sor[0],
                  'fajta': sor[1],
                  'kor': int(sor[2])}
        állatok.append(szótár)

print(állatok)
