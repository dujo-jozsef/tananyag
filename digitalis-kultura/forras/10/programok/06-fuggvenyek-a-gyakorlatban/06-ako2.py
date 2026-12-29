#!/usr/bin/env python3

def akóba_vált(liter, város):
    if város == 'b':
        return liter/58.6
    elif város == 'p':
        return liter/53.72

print('999 liter Budán', akóba_vált(999, 'b'), 'akó.')
print('999 liter Pesten', akóba_vált(999, 'p'), 'akó.')


