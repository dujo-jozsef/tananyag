#!/usr/bin/env python3

hőmérsékletek = [7, 5, -2, 0, -4, 3, 3, 3, 4, 4]
#Volt-e olyan, hogy egymás utáni hajnalokon ugyanazt a hőmérsékletet mérték?

volt_egymás_után_ugyanaz = False

for index in range(1, len(hőmérsékletek)): #a 0. értéket nem hasonlítjuk
    if hőmérsékletek[index-1] == hőmérsékletek[index]:
        volt_egymás_után_ugyanaz = True
        break

if volt_egymás_után_ugyanaz:
    print('Volt olyan, hogy egymás utáni hajnalokon ugyanazt a hőmérsékletet mérték.')
