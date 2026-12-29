#!/usr/bin/env python3
szöveg = 'szöveg'
lista = ['l', 'i', 's', 't', 'a']

#kiírás
print(szöveg)
print(lista)
print(''.join(lista))

#első és utolsó elem
print(szöveg[0], szöveg[-1])
print(lista[0], lista[-1])

#milyen hosszú a string, hány elemű a lista
print(len(szöveg))
print(len(lista))

#bejárásuk, egy-egy szóközzel, hogy látványosabb legyen
for karakter in szöveg:
    print(karakter, ' ', end='')
print('')

for elem in lista:
    print(elem, ' ', end='')
print('')
