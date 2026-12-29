#!/usr/bin/env python3

mondat = input('Írj ide egy mondatot! ')
szavak = mondat.split()
print('A szavakat tartalmazó lista:', szavak)
print('Újra összerakva:')
print(' '.join(szavak))
