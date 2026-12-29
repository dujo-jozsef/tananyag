#!/usr/bin/env python3

név1 = input('Írd ide egy ország nevét! ')
népesség1 = input('Hányan laknak itt? ')
népesség1 = int(népesség1)
terület1 = input('Hány négyzetkilométer az ország? ')
terület1 = int(terület1)

név2 = input('Írd ide egy másik ország nevét! ')
népesség2 = input('Hányan laknak itt? ')
népesség2 = int(népesség2)
terület2 = input('Hány négyzetkilométer az ország? ')
terület2 = int(terület2)

népsűrűség1 = népesség1 / terület1
népsűrűség2 = népesség2 / terület2

print(név1, 'népsűrűsége:', népsűrűség1, 'fő/km2.')
print(név2, 'népsűrűsége:', népsűrűség2, 'fő/km2.')

# nem valószínű, hogy lenne két egyenlő népsűrűség
if népsűrűség1 > népsűrűség2:
    print(név1, 'népsűrűsége nagyobb.')
else:
    print(név2, 'népsűrűsége nagyobb.')
    
        

