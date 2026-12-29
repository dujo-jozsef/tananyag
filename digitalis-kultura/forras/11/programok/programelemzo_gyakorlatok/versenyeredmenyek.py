# Elemezd a program működését!
# Listázd ki az átlag alatt teljesítő versenyzők neveit és pontszámait!

#!/usr/bin/env python3

versenyzok = [{'név': 'Kékes Dénes', 'város': 'Budapest', 'pontszám': 1014},{'név': 'Hidas Bérci', 'város': 'Kecskemét', 'pontszám': 1201},{'név': 'Galya Benő', 'város': 'Kecskemét', 'pontszám': 889},{'név': 'Szilvási Szilárd', 'város': 'Tata', 'pontszám': 956}]

ossz_pontszam = 0
print('1000 pont feletti versenyzők:')
for versenyzo in versenyzok:  
  ossz_pontszam += versenyzo['pontszám']
  if versenyzo['pontszám'] > 1000:    
    print(f"{versenyzo['név']} pontszáma: {versenyzo['pontszám']} ")

print(f"Átlagpontszám: {ossz_pontszam/len(versenyzok)}")