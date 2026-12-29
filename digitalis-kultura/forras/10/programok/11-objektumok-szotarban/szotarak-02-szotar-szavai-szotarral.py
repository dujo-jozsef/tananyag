#!/usr/bin/env python3

szótár = {'nagy': 'big', 'pici': 'tiny',
          'én': 'I', 'foci': 'soccer',
          'ott': 'there', 'szarvas': 'deer',
          'soha': 'never'}

kérdezett_szó = None

while kérdezett_szó != '':
    kérdezett_szó = input('Melyik magyar szóra vagy kíváncsi angolul? ')
    if kérdezett_szó != '':
        print(kérdezett_szó, 'keresésének eredménye:',
              #szótár[kérdezett_szó])
              szótár.get(kérdezett_szó, 'Nincs ilyen szó.'))
