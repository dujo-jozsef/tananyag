# 1. Elemezd a program működését!
# 2. Bővítsd úgy a programot, hogy kilistázza a csak az A üzletben vásárlókat!
# 3. Bővítsd úgy a programot, hogy kilistázza a csak a B üzletben vásárlókat!

a_uzletben_vasarolt        = []
b_uzletben_vasarolt        = []
mindket_uzletben_vasarolt  = []
csak_egy_uzletben_vasarolt = []
a_ket_uzlet_vasarloi       = []

forras = open('vasarlok_a.txt')
for sor in forras: 
  sor = sor.strip( ) 
  a_uzletben_vasarolt.append(sor)   
forras.close( )

forras = open('vasarlok_b.txt')
for sor in forras: 
  sor = sor.strip( ) 
  b_uzletben_vasarolt.append(sor)   
forras.close( )

a_ket_uzlet_vasarloi  = a_uzletben_vasarolt[:]
for nev in b_uzletben_vasarolt:
  if nev not in a_ket_uzlet_vasarloi:
    a_ket_uzlet_vasarloi.append(nev)  

for nev in a_uzletben_vasarolt:
  if nev in b_uzletben_vasarolt:
    mindket_uzletben_vasarolt.append(nev)    

print('Az A üzlet vásárlói:', ', '.join(a_uzletben_vasarolt))
print('A B üzlet vásárlói:', ', '.join(b_uzletben_vasarolt))
print('Az összes vásárló:', ', '.join(sorted(a_ket_uzlet_vasarloi)))
print('Mindkét üzletben vásárolt:', ', '.join(mindket_uzletben_vasarolt))