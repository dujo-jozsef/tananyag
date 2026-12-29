#!/usr/bin/env python3

magyar_mondat = input('Kérek egy mondatot! ')
eszperente_mondat = []

magánhangzók = 'aáeéiíoóöőuúüű'

for karakter in magyar_mondat:
    if karakter in magánhangzók:
        eszperente_mondat.append('e')
    else:
        eszperente_mondat.append(karakter)

print('Gyenge eszperente:', ''.join(eszperente_mondat))
