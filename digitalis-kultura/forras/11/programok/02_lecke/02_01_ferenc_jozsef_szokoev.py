#!/usr/bin/env python3

idei_év = 2022
for év in range(1848, idei_év+1):
    if év % 4 == 0 and \
        (év % 100 != 0 or év % 400 == 0):
        print(év, '.', sep='')
