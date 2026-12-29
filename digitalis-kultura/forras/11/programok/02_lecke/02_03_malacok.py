#!/usr/bin/env python3

malacok = [['Töfi', 'szalma'],
           ['Röfi', 'fa'],
           ['Döfi', 'kő']]
for malac in malacok:
    print(malac[0], ' házának anyaga: ' , malac[1], '.', sep='', end='')
    if malac[1] == 'kő':
        print(' A farkas nem tudja bántani ', malac[0], 't.', sep='')
    else:
        print()
