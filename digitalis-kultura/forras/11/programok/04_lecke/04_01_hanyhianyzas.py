#!/usr/bin/env python3

hiányzók = [[3, 4, 0, 0, 1],
            [2, 3, 0, 0, 0],
            [4, 3, 2, 3, 4],
            [0, 0, 1, 0, 0]]
#Hány hiányzás volt összesen?
összes = 0
for hét in hiányzók:
    for nap in hét:
        összes += nap
print('Összesen', összes, 'hiányzás volt.')

#másik megoldás
összes = 0
for hét in hiányzók:
    összes += sum(hét)
print('Összesen', összes, 'hiányzás volt.')

#harmadik megoldás, lapítást (flattening) használunk, ez erősen Pythonos megoldás
print('Összesen', sum(nap for hét in hiányzók for nap in hét), 'hiányzás volt.')

