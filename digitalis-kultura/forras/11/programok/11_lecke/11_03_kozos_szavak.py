#!/usr/bin/env python3

fricska = ['anya', 'maci', 'baba',
           'apa', 'kaja', 'ló',
           'erősáramú feszültségszabályzó']
kökény = ['apa', 'autó', 'anya',
          'víz', 'maci', 'könyv', 'nagyi',
          'pörgettyűs tájoló']

szójegyzék = fricska[:]

for szó in kökény:
    if szó not in szójegyzék:
        szójegyzék.append(szó)

print('Fricska elsõ szavai:', ', '.join(sorted(fricska)))
print('Kökény elsõ szavai:', ', '.join(sorted(kökény)))
print('A kész szójegyzék:', ', '.join(sorted(szójegyzék)))
