#!/usr/bin/env python3

hőmérsékletek = [7, 5, -2, 0, -4, 3, 3, 3, 4, 4]
#Hányadik hajnalon volt fagy először?

első_fagy = None
for index in range(len(hőmérsékletek)):
    if hőmérsékletek[index] < 0:
        első_fagy = index
        break

print('Az első fagyos nap a(z) ', első_fagy+1, '.', sep='')

#Másik megoldás, Pythonosabb:    
első_fagy = None
for index, hőmérséklet in enumerate(hőmérsékletek):
    if hőmérséklet < 0:
        első_fagy = index
        break

print('Az első fagyos nap a(z) ', első_fagy+1, '.', sep='')
    
