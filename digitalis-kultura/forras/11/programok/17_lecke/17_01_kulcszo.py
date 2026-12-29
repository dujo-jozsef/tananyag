#!/usr/bin/env python3

def köszön(hogyan, kinek):
    return hogyan + ' ' + kinek + '!'

print(köszön('Ave,', 'Caesar'))
print(köszön('Szevasz,', 'Tavasz'))

def köszön(hogyan='Ave,', kinek='Caesar'):
    return hogyan + ' ' + kinek + '!'

print(köszön('Szevasz,', 'Tavasz')) # Továbbra is megadhatjuk a paramétereket helyzeti paraméterként.
print(köszön()) # Paraméterek nélkül a függvény a definíciókor megadott alapértelmezett értékeket használja.
print(köszön(hogyan='Szevasz,')) # Nem kell minden paramétert megadni. Amelyiket nem adjuk meg, annak az alapértelmezett értékét használja a függvény.
print(köszön(kinek='Tavasz'))
print(köszön(hogyan='Szevasz,', kinek='Tavasz')) # A kulcsszóparaméterek megadási sorrendje felcserélhetõ.
#print(köszön(kinek='Tavasz', 'Ave,')) # Kulcsszóparamétert nem követhet helyzeti paraméter.
print(köszön('Ave,', kinek='Tavasz')) # Helyzeti paramétert követhet kulcsszóparaméter, pl: print('Szia', 'mia!', sep='-')
#print(köszön(hogyan='Szevasz,', 'Tavasz')) # Kulcsszóparamétert nem követhet helyzeti paraméter, még akkor sem, ha jó a paraméterek sorrendje.
hogyan = 'Pá,'
kinek = 'kis aranyom'
print(köszön(hogyan=hogyan, kinek=kinek))
