#!/usr/bin/env python3

bevételek = [3, 8, 10, 19.35, -6, 5.1, 9, 20]

ennyi_pennyt_kapott_fontban = 0

for bevétel in bevételek:
    if bevétel > 0 and bevétel % 1 != 0:
        ennyi_pennyt_kapott_fontban += bevétel % 1

print('A pincér', ennyi_pennyt_kapott_fontban * 100,
      'pennyt kapott.')
