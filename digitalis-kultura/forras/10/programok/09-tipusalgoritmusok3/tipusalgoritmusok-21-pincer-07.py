#!/usr/bin/env python3

bevételek = [3, 8, 10, 19.35, -6, 5.1, 9, 20]

def kiszámol(bevételek_listája, kezdeti_pénz):
    végső_pénz = sum(bevételek_listája) + kezdeti_pénz
    return végső_pénz

eleve_a_tárcában = float(input('Mennyi pénz \
van a pincérnél az óra elején? '))

print('A pénztárcában',
      round(kiszámol(bevételek, eleve_a_tárcában), 2),
      'font van.')
