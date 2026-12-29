# Elemezd a program működését!
# Egészítsd ki úgy, hogy a következő sorban kettővel, az azt követőben hárommal szorozza az első sorban megjelenített számokat!
# Bővítsd a szorzótáblát a 10-es számig!

#!/usr/bin/env python3

sor = 1
for oszlop in range(1,11):  
  szam = oszlop * sor
  szam_ki = str(szam)
  while len(szam_ki) < 3:
    szam_ki = ' ' + szam_ki
  print(szam_ki, end =" ")
