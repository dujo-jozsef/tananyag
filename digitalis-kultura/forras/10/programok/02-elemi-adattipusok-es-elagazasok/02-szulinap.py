#!/usr/bin/env python3

idei_év = 2021
év = input('Melyik évben születtél? ')
év = int(év)
volte = input('Volt már idén születésnapod? (i/n) ')

szülinapok_száma = idei_év - év - 1
if volte == 'i':
    szülinapok_száma = szülinapok_száma + 1
print('Utoljára a ', szülinapok_száma, '. születésnapodat ünnepelted.', sep='')

