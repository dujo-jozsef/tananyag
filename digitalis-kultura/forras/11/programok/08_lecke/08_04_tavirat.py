#!/usr/bin/env python3

def távirattá_alakít(szöveg):
    szövegközi_írásjelek = ',;:"'
    írásjeltelen = []
    for karakter in szöveg:
        if karakter not in szövegközi_írásjelek:
            írásjeltelen.append(karakter)
    irásjeltelen = ''.join(írásjeltelen)

    helyettesítések = [['Á', 'AA'], ['É', 'EE'], ['Í', 'II'],
                       ['Ó', 'OO'], ['Ú', 'UU'], ['Ö', 'OE'],
                       ['Ő', 'OOE'], ['Ü', 'UE'], ['Ű', 'UUE'],
                       ['.', ' STOP'], ['?', ' STOP'], ['!', ' STOP']]
    távirat = []    
    for karakter in írásjeltelen:
        volt_helyettesítés = False
        for helyettesítés in helyettesítések:
            if karakter == helyettesítés[0]:
                távirat.append(helyettesítés[1])
                volt_helyettesítés = True
                break
        if not volt_helyettesítés:
            távirat.append(karakter)
    távirat = ''.join(távirat)
    return távirat
                                   
átalakítandó = input('Mi lesz a távirat szövege? ')
print('Táviratként:', távirattá_alakít(átalakítandó.upper()))
