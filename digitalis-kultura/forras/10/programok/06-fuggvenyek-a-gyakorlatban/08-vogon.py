#!/usr/bin/env python3
import random

def verssor():
    jelzők = ['Nyekergő', 'Gombölyű', 'Piros', 'Vidám', 'Iszonytató']
    tárgyak = ['amőbát', 'ablakokat', 'sárgolyót', 'kútkávát']
    állítmányok = ['dobálunk', 'eszünk', 'álmodunk', 'éneklünk']
    írásjelek = ['.', '?', '!', '?!']
    return random.choice(jelzők) + ' ' + random.choice(tárgyak) + ' ' \
           + random.choice(állítmányok) + random.choice(írásjelek)

def versszak(sorok_száma):
    vsz = ''
    for _ in range(sorok_száma):
        vsz += verssor() + '\n'
    return vsz

def egyszerű_vers(versszakok_száma, verssorok_száma):
    vers = ''
    for _ in range(versszakok_száma):
        vers += versszak(verssorok_száma) + '\n'
    return vers

def jóféle_vers(sorok_számai):
    vers=''
    for sorok_száma in sorok_számai:
        vers += versszak(sorok_száma) + '\n'
    return vers

print(egyszerű_vers(3,4))
print('--------------')
print(jóféle_vers([2,2,4]))
