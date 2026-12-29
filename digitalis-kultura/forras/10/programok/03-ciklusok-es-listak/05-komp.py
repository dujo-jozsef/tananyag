#!/usr/bin/env python3
import random

tömegek = []
for _ in range(20):
    tömegek.append(random.randint(1000,10000))
# kész a listánk
print(tömegek) #csak hogy könnyű legyen ellenőrizni

volt_nehéz = False
nehezek_száma = 0
össztömeg = 0
nehezek_össztömege = 0
for tömeg in tömegek:
    össztömeg = össztömeg + tömeg
    if tömeg > 9300:
        volt_nehéz = True
        nehezek_száma += 1
        nehezek_össztömege += tömeg
        
if volt_nehéz:
    print('Volt 9300 kilónál nehezebb jármű.')

print(nehezek_száma, '9300 kilónál nehezebb jármű volt.')
print('Ma', össztömeg, 'kilónyi járművet vitt át a komp.')
print('Ebből nehéznek összesen', nehezek_össztömege, 'kilónyi számít.')

