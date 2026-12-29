#!/usr/bin/env python3

szöveg = input('Írj ide egy szót kisbetűkkel! ')
szöveg = szöveg.upper()

lista = []

for betű in szöveg:
    print('A(z)', betű, 'kerül a listába.', end=' ')
    lista.append(betű)
    print('A lista értéke most: ', lista)
