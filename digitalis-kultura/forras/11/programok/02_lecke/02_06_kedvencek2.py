#!/usr/bin/env python3

def adatokat_bekér():
    név = input('Mi a neve? ')
    teljesítmény = input('Mi a legjelentősebb teljesítménye? ')
    év = int(input('Melyik évben érte ezt el? '))
    szótár = {'név': név, 'teljesítmény': teljesítmény, 'év': év}
    return szótár

def nagymestereket_listáz(nagymesterek):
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

új_ember = adatokat_bekér()
nagymesterek.append(új_ember)

print('A nagymesterek listája ilyen lett:')
nagymestereket_listáz(nagymesterek)
