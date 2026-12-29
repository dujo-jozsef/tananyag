# 1. Elemezd a program működését!
# 2. Bővítsd úgy a programot, hogy a lista elemeit csökkenő sorrendben is megjelenítse!

#!/usr/bin/env python3

lista = [5, 3, 9, 1, 7]

def csere(teljes_lista,index1,index2):
  temp                 = teljes_lista[index1]
  teljes_lista[index1] = teljes_lista[index2]
  teljes_lista[index2] = temp

for i in range(len(lista)-1):
  for j in range(i+1,len(lista)):
    if lista[i] > lista[j]:
      csere(lista,i,j)
      
print(lista)