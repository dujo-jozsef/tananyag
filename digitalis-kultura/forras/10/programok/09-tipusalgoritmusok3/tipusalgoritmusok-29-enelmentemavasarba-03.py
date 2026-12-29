#!/usr/bin/env python3

mondat = ['Én', 'elmentem', 'a', 'vásárba', 'fél', 'pénzen.']

írásjelek = '.?!'

for szó in mondat:
    if szó[-1] in írásjelek:
        print('Van olyan szó, ami után írásjel áll.')
        
