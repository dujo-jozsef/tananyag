# Elemezd a program működését!
# Egészítsd ki úgy a programot, hogy kiírja a képernyőre a legkisebb éves bevétellel rendelkező (leggyengébb) áruház sorszámát és éves bevételét is!
# Írasd ki a képernyőre a leggyengébb áruház legkisebb havi bevételét és annak a hónapnak a sorszámát, amelyben ezt elérte! 

#!/usr/bin/env python3

aruhazak_bevetelei = [[11, 8, 13, 21, 6, 9, 17, 23, 20, 7, 29, 28],  [9, 10, 15, 14, 8, 11, 17, 21, 19, 12, 24, 26],  [19, 33, 23, 24, 29, 19, 31, 23, 15, 17, 24, 34]]

aruhaz_index       = 0
max_aruhaz_index_pl= 0
max_aruhaz_bevetel = 0
for aruhaz in aruhazak_bevetelei:
  honap_index  = 0
  aruhaz_index += 1
  print(f'A(z) {aruhaz_index}. áruház adatai:')
  for havi_bevetel in aruhaz:
    honap_index  += 1
    print(f'{honap_index}. havi bevétele: {havi_bevetel} eFt')
  print(f'Éves bevétele: {sum(aruhaz)} eFt')
  if sum(aruhaz)>max_aruhaz_bevetel:
    max_aruhaz_bevetel = sum(aruhaz)
    max_aruhaz_index_pl=aruhaz_index
print(f'A legtöbb éves bevétele a(z) {max_aruhaz_index_pl}. áruháznak volt. Összesen {max_aruhaz_bevetel} eFt.')