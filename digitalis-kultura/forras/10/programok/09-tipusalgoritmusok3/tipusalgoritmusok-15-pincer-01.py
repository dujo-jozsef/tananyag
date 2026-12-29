#!/usr/bin/env python3

bevételek = [3, 8, 10, 19.35, -6, 5.1, 9, 20]

vásárolt_a_pincér = False

for bevétel in bevételek:
    if bevétel < 0:
        vásárolt_a_pincér = True
        break
if vásárolt_a_pincér:
    print('Volt, hogy a pincér vásárolt is.')
else:
    print('Csak a pincérnek fizettek.')
