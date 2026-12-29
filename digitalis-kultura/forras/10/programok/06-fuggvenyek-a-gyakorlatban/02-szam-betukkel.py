#!/usr/bin/env python3

def betűkkel(szám):
    számok_nevei = ['nulla', 'egy', 'kettő', 'három', 'négy', 'öt', 'hat', 'hét', 'nyolc', 'kilenc']
    return számok_nevei[szám]

for szám in range(10):
    print(szám, betűkkel(szám))
