#!/usr/bin/env python3

bevételek = [3, 8, 10, 19.35, -6, 5.1, 9, 20]

for bevétel in bevételek:
    if bevétel % 5 == 0:
        print('Volt olyan vendég, aki tudott csupa ötfontossal fizetni.')
        break
        
