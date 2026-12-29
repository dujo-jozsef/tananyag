#!/usr/bin/env python3

fricska = ['anya', 'maci', 'baba',
           'apa', 'kaja', 'ló',
           'erősáramú feszültségszabályzó']
kökény = ['apa', 'autó', 'anya',
          'víz', 'maci', 'apa', 'nagyi',
          'pörgettyűs tájoló']

fricska_halmaz = set(fricska)
kökény_halmaz = set(kökény)

szójegyzék = fricska_halmaz | kökény_halmaz

print('Fricska elsõ szavai:', ', '.join(sorted(fricska_halmaz)))
print('Kökény elsõ szavai:', ', '.join(sorted(kökény_halmaz)))
print('A kész szójegyzék:', ', '.join(sorted(szójegyzék)))
