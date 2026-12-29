#!/usr/bin/env python3

mondat = None
while mondat != '':
    mondat = input('Írj ide egy mondatot! ')
    if len(mondat) > 0:
        if mondat[-1] != '!' and mondat[-1] != '?' and mondat[-1] != '.':
            print('Hát ejnye!')
        else:
            print('Igazán gyönyörű mondat!')
    
