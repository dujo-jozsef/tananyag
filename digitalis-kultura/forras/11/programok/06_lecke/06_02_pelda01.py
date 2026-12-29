#!/usr/bin/env python3

bevételek = [1, 5, 2, 3, 4]
adózott_bevételek = []

for bevétel in bevételek:
    adó = round(bevétel * 0.49)
    marad = bevétel - adó
    adózott_bevételek.append(marad)

print('A taxis adózott bevételei:', ', '.join(map(str, adózott_bevételek)))
