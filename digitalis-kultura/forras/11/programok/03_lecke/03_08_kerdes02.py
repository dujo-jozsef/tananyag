#!/usr/bin/env python3

hőmérsékletek = [7, 5, -2, 0, -4, 3, 3, 3, 4, 4]
#Volt-e olyan hajnal, amikor fagyott?

volt_fagy = False

for hőmérséklet in hőmérsékletek:
    if hőmérséklet < 0:
        volt_fagy = True
        break

if volt_fagy:
    print('Volt fagyos hajnal.')
    
