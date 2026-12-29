#!/usr/bin/env python3

def szótáraz(magyar_szó):
    szótár = [['nagy', 'big'], ['pici', 'tiny'],
              ['én', 'I'], ['foci', 'soccer'],
              ['ott', 'there'], ['szarvas', 'deer'],
              ['soha', 'never']]

    for elem in szótár:
        if elem[0] == magyar_szó:
            return elem[1]

    return 'Nincs ilyen szó a szótárban.'


kérdezett_szó = None

while kérdezett_szó != '':
    kérdezett_szó = input('Melyik magyar szóra vagy kíváncsi angolul? ')
    if kérdezett_szó != '':
        print(kérdezett_szó, 'keresésének eredménye:',
              szótáraz(kérdezett_szó))
