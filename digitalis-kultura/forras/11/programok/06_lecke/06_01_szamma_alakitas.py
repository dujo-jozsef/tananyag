#!/usr/bin/env python3

számok_string_formában = ['1', '5', '2', '3', '4']
print('Stringként: ', számok_string_formában)

# első módszer: ciklus
számok = []
for string in számok_string_formában:
    szám = int(string)
    számok.append(szám)    
print('Első módszerrel: ', számok)

# második módszer: map
számok = list(map(int, számok_string_formában))
print('Második módszerrel: ', számok)

# harmadik módszer: listaértelmezés
számok = [ int(string) for string in számok_string_formában ]
print('Harmadik módszerrel: ', számok)
