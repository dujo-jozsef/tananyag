#!/usr/bin/env python3

with open('tura.txt') as forrásfájl:
    magasságok = forrásfájl.read().strip().split(', ')

magasságok = list(map(int, magasságok))

irányok = []
for index in range(1, len(magasságok)):
    if magasságok[index] < magasságok[index-1]-3:
        irányok.append('Le')
    elif magasságok[index] > magasságok[index-1]+3:
        irányok.append('Fel')
    else:
        irányok.append('=')

print('A magasság változása:', ', '.join(irányok))

    
    
    
    
