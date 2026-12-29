#!/usr/bin/env python3

def farkas(liba_tömege):
    if liba_tömege > 3:
        return 0
    else:
        return liba_tömege

libák = [1, 5, 2, 3, 4]
róka_libái = []

for liba in libák:
    marad = farkas(liba)
    róka_libái.append(marad)
    
print('A rókánál maradt libák:', ', '.join(map(str, róka_libái)))
