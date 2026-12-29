#!/usr/bin/env python3

class Diák:
    pass

egyik = Diák()
egyik.vezetéknév = 'Lopakodó'
egyik.keresztnév = 'Kasztanyetta'
egyik.évfolyam = 11

másik = Diák()
másik.vezetéknév = 'Surranó'
másik.keresztnév = 'Szalicil'
másik.évfolyam = 11

print(egyik.keresztnév, másik.évfolyam)

másik.évfolyam += 1
egyik.keresztnév = egyik.keresztnév + ' ' + 'Harmónia'



