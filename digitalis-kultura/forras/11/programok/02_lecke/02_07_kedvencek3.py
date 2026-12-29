#!/usr/bin/env python3

def adatokat_bekér():
    név = input('Mi a neve? ')
    teljesítmény = input('Mi a legjelentősebb teljesítménye? ')
    év = int(input('Melyik évben érte ezt el? '))
    szótár = {'név': név, 'teljesítmény': teljesítmény, 'év': év}
    return szótár

def nagymestereket_listáz(nmk):
    for nm in nagymesterek:
        print(nm['név'], ': ', nm['teljesítmény'], ' (', nm['év'], ')', sep='')

nagymesterek = [{'név': 'Polgár Judit',
                 'teljesítmény': 'Garri Kaszparov legyőzése',
                 'év': 2002},
                {'név': 'Kempelen törökje',
                 'teljesítmény': 'Napóleon legyőzése (sakkban)',
                 'év': 1809},
                {'név': 'Beth Harmon',
                 'teljesítmény': 'TV-sorozattá lett az "élete"',
                 'év': 2020}]

nagymestereket_listáz(nagymesterek)

bõvítjük = None
while bõvítjük != 'n':
    bõvítjük = input('Akarsz új nagymestert megadni? (i/n) ')    
    if bõvítjük == 'i':
        nagymesterek.append(adatokat_bekér())

print('A nagymesterek listája ilyen lett:')
nagymestereket_listáz(nagymesterek)
