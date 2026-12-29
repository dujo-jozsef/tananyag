#!/usr/bin/env python3

def monogram(név):
    szóköz_helye = név.index(' ')
    return név[0] + '. ' + név[szóköz_helye+1] + '.'
    
név = input('Írj ide egy nevet! ')
print(név, 'monogramja:', monogram(név))
