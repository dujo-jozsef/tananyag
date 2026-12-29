#!/usr/bin/env python3

lista = [5, 3, 9, 1, 7]
 
for egyik in range(len(lista)-1):
    for másik in range(egyik+1, len(lista)):
        print(lista, 'ezeket hasonlítom:', egyik, másik, end=' ')
        if lista[egyik] > lista [másik]:
            lista[egyik], lista[másik] = lista[másik], lista[egyik]
            print('csere volt, új sorrend:', lista[egyik], lista[másik],
                  'a lista a csere után:', lista)
        else:
            print('nem cserélünk')
