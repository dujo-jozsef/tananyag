#!/usr/bin/env python3

def távirattá_alakít(szöveg):
    helyettesítések = {'Á': 'AA', 'É': 'EE', 'Í': 'II',
                       'Ó': 'OO', 'Ú': 'UU',
                       'Ö': 'OE', 'Ő': 'OOE',
                       'Ü': 'UE', 'Ű': 'UUE',
                       '.': ' STOP', '?': ' STOP', '!': ' STOP',
                       ',': '', ';': '', ':': '', '"': ''}
    for helyettesítendő, helyettesítő in helyettesítések.items():
        szöveg = szöveg.replace(helyettesítendő, helyettesítő)
    return szöveg
    
print('Táviratként:', távirattá_alakít(input('Mi lesz a távirat szövege? ').upper()))
