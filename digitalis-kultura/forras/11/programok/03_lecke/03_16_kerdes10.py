#!/usr/bin/env python3

hőmérsékletek = [7, 5, -2, 0, -4, 3, 3, 3, 4, 4]
#Hányadik hajnalon volt először melegebb, mint előző nap?

melegebb_indexe = None

for index in range(1, len(hőmérsékletek)): #a 0. értéket nem hasonlítjuk
    if hőmérsékletek[index-1] < hőmérsékletek[index]:
        melegebb_indexe = index
        break

if melegebb_indexe: # A None logikai értéke hamis, minden 0-tól elétrő számé igaz, 0 meg nem szerepelhet itt.
    print('Az első nap, amelyik melegebb az előzőnél a(z) ', melegebb_indexe+1, '.', sep='')
