# 1. Elemezd a program működését!
# 2. Egészítsd ki úgy, hogy a szorzás és az osztás is működjön!
# 3. Bővítsd a kódot úgy, hogy ha a felhasználó hibás műveleti jelet ad meg, akkor az "Ismeretlen művelet" hibajelzés jelenjen meg!

#!/usr/bin/env python3

muvelet = input('Adjon meg egy műveletet! (+ - * /)')
szám1   = int(input('Adjon meg egy egész számot!'))
szám2   = int(input('Adjon meg egy egész számot!'))

if muvelet == '+':
  print(f'Az eredmény: {szám1 + szám2}')
elif muvelet == '-':
  print(f'Az eredmény: {szám1 - szám2}')
