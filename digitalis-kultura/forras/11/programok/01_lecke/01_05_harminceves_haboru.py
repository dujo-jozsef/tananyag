#!/usr/bin/env python3

válasz = None
próbálkozások = 0
 
while válasz != 30:
    if próbálkozások >= 3:
        print('Súgok: 1618-tól 1648-ig tartott.')
    válasz = input('Hány évig tartott a harmincéves háború? ')
    válasz = int(válasz)
    próbálkozások += 1
    if válasz > 30:
        print('Rövidebb volt.')
    elif válasz < 30:
        print('Hosszabb volt.')
   
print('Ügyes! Nem gondoltam volna...')
