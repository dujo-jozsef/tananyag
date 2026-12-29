#!/usr/bin/env python3

csúcsok = [{'név': 'Kékes', 'hegység': 'Mátra', 'magasság': 1014},
           {'név': 'Hidas-bérc', 'hegység': 'Mátra', 'magasság': 971},
           {'név': 'Galya-tető', 'hegység': 'Mátra', 'magasság': 964},
           {'név': 'Szilvási-kő', 'hegység': 'Bükk-vidék', 'magasság': 961},
           {'név': 'Péter hegyese', 'hegység': 'Mátra', 'magasság': 960},
           {'név': 'Kettős-bérc', 'hegység': 'Bükk-vidék', 'magasság': 958},
           {'név': 'Istállós-kő', 'hegység': 'Bükk-vidék', 'magasság': 958}]
#Mennyi a mátrai csúcsok magasságának átlaga?
mátra_magasság_összesen = 0
mátra_darabszám = 0

for csúcs in csúcsok:
    if csúcs['hegység'] == 'Mátra':
        mátra_magasság_összesen += csúcs['magasság']
        mátra_darabszám += 1

mátra_átlag = mátra_magasság_összesen / mátra_darabszám
print('A mátrai csúcsok átlagosan', round(mátra_átlag), 'méteresek.')
