# 1. Elemezd a program működését!
# 2. Módosítsd úgy a programot, hogy helyes felhasználónév és jelszó páros esetén a felhasználónak ne kelljen ismét megadnia az adatait!
# 3. Egészítsd ki úgy, hogy 
#   a. hibás felhasználónév esetén az "Ismeretlen felhasználó" üzenet jelenjen meg; 
#   b. hibás jelszó esetén a "Rossz jelszó" üzenet jelenjen meg;
#   c. ha mindkét adat hibás, akkor csak az "Ismeretlen felhasználó" üzenet jelenjen meg!

#!/usr/bin/env python3
jo_fnev     = 'Bubu'
jo_jelszo   = 'Ubub_x13'
probalkozas = 0;
belephet    = 0;

while probalkozas < 3:
  fnev        = input('Adja meg a felhasználónevét!')
  jelszo      = input('Adja meg a jelszavát!')
  probalkozas += 1;
  print(probalkozas)
  if (jelszo == jo_jelszo) & (fnev == jo_fnev):
    belephet  = 1;

if belephet  == 1:
  print('Beléphet')
else:
  print('Nincs több próbálkozás')
