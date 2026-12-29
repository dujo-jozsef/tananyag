#!/usr/bin/env python3

class Diák:
    def __init__(self, vn, kn, évf):
        self.vezetéknév = vn
        self.keresztnév = kn
        self.évfolyam = évf

egyik = Diák('Lopakodó', 'Kasztanyetta', 11)
másik = Diák('Surranó', 'Szalicil', 11)

v = input('Mi a harmadik diák vezetékneve? ')
k = input('Mi a harmadik diák keresztneve? ')
é = int(input('Mi a harmadik diák évfolyama? '))

harmadik = Diák(v, k, é)

diákok = [egyik, másik, harmadik]
print(diákok[-1].keresztnév)


