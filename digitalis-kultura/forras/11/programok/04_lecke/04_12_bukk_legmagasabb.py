#!/usr/bin/env python3

csúcsok = [{'név': 'Kékes', 'hegység': 'Mátra', 'magasság': 1014},
           {'név': 'Hidas-bérc', 'hegység': 'Mátra', 'magasság': 971},
           {'név': 'Galya-tető', 'hegység': 'Mátra', 'magasság': 964},
           {'név': 'Szilvási-kő', 'hegység': 'Bükk-vidék', 'magasság': 961},
           {'név': 'Péter hegyese', 'hegység': 'Mátra', 'magasság': 960},
           {'név': 'Kettős-bérc', 'hegység': 'Bükk-vidék', 'magasság': 958},
           {'név': 'Istállós-kő', 'hegység': 'Bükk-vidék', 'magasság': 958}]
#Melyik a Bükk-vidék legmagasabb csúcsa?
bükk_magasság = 0
bükk_csúcs = None

for csúcs in csúcsok:
    if csúcs['hegység'] == 'Bükk-vidék':
        if csúcs['magasság'] > bükk_magasság:
            bükk_magasság = csúcs['magasság']
            bükk_csúcs = csúcs['név']

print('A Bükk-vidék legmagasabb csúcsa:', bükk_csúcs)
