#!/usr/bin/env python3

hőmérsékletek = [7, 5, -2, 0, -4, 3, 3, 3, 4, 4]
#Hányszor fagyott hajnalban?

fagyos_hajnalok_száma = 0
for hőmérséklet in hőmérsékletek:
    if hőmérséklet < 0:
        fagyos_hajnalok_száma += 1

print(fagyos_hajnalok_száma, 'fagyos hajnal volt.')
