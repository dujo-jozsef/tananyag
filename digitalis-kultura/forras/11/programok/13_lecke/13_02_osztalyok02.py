#!/usr/bin/env python3

class Diák:
    def __init__(self, vn, kn, évf):
        self.vezetéknév = vn
        self.keresztnév = kn
        self.évfolyam = évf

egyik = Diák('Lopakodó', 'Kasztanyetta', 11)
másik = Diák('Surranó', 'Szalicil', 11)

print(egyik.keresztnév, másik.évfolyam)

másik.évfolyam += 1
egyik.keresztnév = egyik.keresztnév + ' ' + 'Harmónia'



