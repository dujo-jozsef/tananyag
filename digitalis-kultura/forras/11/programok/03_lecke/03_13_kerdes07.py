#!/usr/bin/env python3

hőmérsékletek = [7, 5, -2, 0, -4, 3, 3, 3, 4, 4]
#Hányadik hajnalon volt fagy utoljára?

utolsó_fagy = None
for index in range(len(hőmérsékletek)):
    if hőmérsékletek[index] < 0:
        utolsó_fagy = index

print('Az utolsó fagyos nap a(z) ', utolsó_fagy+1, '.', sep='')

#Másik megoldás, Pythonosabb:    
utolsó_fagy = None
for index, hőmérséklet in enumerate(hőmérsékletek):
    if hőmérséklet < 0:
        utolsó_fagy = index

print('Az utolsó fagyos nap a(z) ', utolsó_fagy+1, '.', sep='')
    
