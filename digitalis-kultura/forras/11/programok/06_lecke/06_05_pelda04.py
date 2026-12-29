#!/usr/bin/env python3

def kiír(ragadozó, libalista):
    print('A', ragadozó, 'libái:',
          ', '.join(map(str, libalista)))
    print('A libák száma:', len(libalista),
          'össztömege:', sum(libalista), 'kg.')

libák = [1, 5, 2, 3, 4]
róka_libái = []
farkas_libái = [] 

for liba in libák:
     if liba <= 3:
         róka_libái.append(liba)
     else:
         farkas_libái.append(liba)

kiír('róka', róka_libái)
kiír('farkas', farkas_libái)
