#!/usr/bin/env python3

lista = [5, 3, 9, 1, 7]
 
rendezett = sorted(lista)
print(lista, rendezett)

fordítva_rendezett = sorted(lista, reverse=True)
print(lista, fordítva_rendezett)

lista.sort()
print(lista)

lista.sort(reverse=True)
print(lista)

