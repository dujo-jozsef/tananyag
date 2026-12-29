class Állat:
    def __init__(self, név, faj, kor):
        self.név = név
        self.faj = faj
        self.kor = kor

állatok = []
with open('allatok.txt') as forrásfájl:
    for sor in forrásfájl:
        sor=sor.strip().split()
        állat = Állat(sor[0], sor[1], int(sor[2]))
        állatok.append(állat)

for állat in állatok:
    if állat.faj == 'malac':
        print(állat.név)

        
