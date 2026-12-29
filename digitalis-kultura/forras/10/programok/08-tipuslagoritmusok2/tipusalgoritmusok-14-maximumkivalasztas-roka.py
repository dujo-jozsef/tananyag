#!/usr/bin/env python3

libák = [1,5,2,3,4]

farkas_legkisebb_libája = 100
for liba in libák:
    if liba >= 4:
        if liba < farkas_legkisebb_libája:
            farkas_legkisebb_libája = liba
print('A farkasnak jutó legkisebb liba', farkas_legkisebb_libája, 'kg.') 
