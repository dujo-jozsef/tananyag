# 1. Elemezd a program működését!
# 2. Egészítsd ki úgy a programot, hogy a kecskeméti és pécsi áruházakban történt vásárlásokat is külön listákban tárolja, majd megjelenítse!
# 3. Módosítsd úgy a programot, hogy az áruházak listáiban csak a 800 Ft-nál nagyobb értékű vásárlások szerepeljenek!

#!/usr/bin/env python3

vasarlasok = []    
print("Vásárlások")
forras = open('vasarlasok.txt')
for sor in forras: 
  sor = sor.strip( ) 
  print(sor)
  adat_tmb = sor.split(", ")
  vasarlasok.append(adat_tmb)
forras.close( )

budapesti  = []
kecskemeti = []
pecsi      = []

print("")
print("Budapesti vásárlások")
for vasarlas in vasarlasok:
  if vasarlas[1] == "Budapesti pláza":
    budapesti.append(vasarlas)
for vasarlas in budapesti:
  print(f'név: {vasarlas[0]}  áruház: {vasarlas[1]}  érték: {vasarlas[2]} Ft')