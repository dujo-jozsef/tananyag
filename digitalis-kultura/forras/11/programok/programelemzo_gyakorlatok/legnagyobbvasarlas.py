# 1. Elemezd a program működését!
# 2. Többen is elérték a maximális vásárlási összeget. Bővítsd úgy a programot, hogy a legjobb vevők neveit listába tárolja, majd a végén valamennyit megjelenítse!

#!/usr/bin/env python3

vasarlasok   = []
max_bevetel  = 0
legjobb_vevo = ''
    
with open('vasarlasok_1.txt') as forrásfájl: 
  for sor in forrásfájl:
    sor = sor.strip( )
    print(sor)
   
    sor_tomb = sor.split(", ") 
    if int(sor_tomb[2]) > max_bevetel:
      max_bevetel  = int(sor_tomb[2])
      legjobb_vevo = sor_tomb[0]
    
print()
print(f'A legjobb vevő: {legjobb_vevo}.  Vásárlásának értéke: {max_bevetel} Ft')