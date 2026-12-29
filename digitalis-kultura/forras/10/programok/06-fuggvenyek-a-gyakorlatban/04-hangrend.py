#!/usr/bin/env python3

def hangrend(szó):
    mély_magánhangzók = ['a', 'á', 'o', 'ó', 'u', 'ú']
    magas_magánhangzók = ['e', 'é', 'i', 'í', 'ö', 'ő', 'ü', 'ű']
    volt_mély = False
    volt_magas = False
    for betű in szó:
        if betű in mély_magánhangzók:
            volt_mély = True
        elif betű in magas_magánhangzók:
            volt_magas = True
    if volt_mély and not volt_magas:
        return('mély')
    elif not volt_mély and volt_magas:
        return('magas')
    elif volt_mély and volt_magas:
        return('vegyes')
    else:
        return('nincs magánhangzó a szóban')
    
szó = input('Írj ide egy szót! ')
print(hangrend(szó))
