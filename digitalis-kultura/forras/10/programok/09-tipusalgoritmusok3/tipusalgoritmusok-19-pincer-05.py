#!/usr/bin/env python3

bevételek = [3, 8, 10, 19.35, -6, 5.1, 9, 20]

ennyiszer_kapott_legalább_5_fontot = 0

for bevétel in bevételek:
    if bevétel >= 5:
        ennyiszer_kapott_legalább_5_fontot += 1

print('A pincér',
      ennyiszer_kapott_legalább_5_fontot,
      'alkalommal kapott legalább 5 fontot.')
