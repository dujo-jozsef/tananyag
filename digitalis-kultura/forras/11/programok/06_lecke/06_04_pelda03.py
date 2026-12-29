#!/usr/bin/env python3

állathangok = {'kacsa': 'háp', 'kutya': 'vaú',
               'birka': 'bee', 'kecske': 'mek',
               'szarvasmarha': 'mú', 'liba': 'gá',
               'malac': 'röff', 'kakas': 'qqriq',
               'macska': 'nyaú'}
              
köszöntések = []

forrásfájl = open('allatok.txt')
for sor in forrásfájl:
    fajta = sor.strip().split()[1]
    köszöntések.append(állathangok[fajta])
    
forrásfájl.close()

print('Állataink üdvözlete: ', ', '.join(köszöntések))
    



