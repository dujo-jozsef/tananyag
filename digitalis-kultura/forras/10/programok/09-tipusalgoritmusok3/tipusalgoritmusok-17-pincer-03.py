#!/usr/bin/env python3

bevételek = [3, 8, 10, 19.35, -6, 5.1, 9, 20]

ennyiszer_kapott_pennyt = 0

for bevétel in bevételek:
    if bevétel > 0 and bevétel % 1 != 0:
        ennyiszer_kapott_pennyt += 1

print('A pincér', ennyiszer_kapott_pennyt,
      'alkalommal kapott pennyt.')
