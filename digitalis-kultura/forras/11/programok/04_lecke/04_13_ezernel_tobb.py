csúcsok = [{'név': 'Kékes', 'hegység': 'Mátra', 'magasság': 1014},
           {'név': 'Hidas-bérc', 'hegység': 'Mátra', 'magasság': 971},
           {'név': 'Galya-tető', 'hegység': 'Mátra', 'magasság': 964},
           {'név': 'Szilvási-kő', 'hegység': 'Bükk-vidék', 'magasság': 961},
           {'név': 'Péter hegyese', 'hegység': 'Mátra', 'magasság': 960},
           {'név': 'Kettős-bérc', 'hegység': 'Bükk-vidék', 'magasság': 958},
           {'név': 'Istállós-kő', 'hegység': 'Bükk-vidék', 'magasság': 958}]
#Van-e ezer méternél magasabb csúcs a listában?
van = False

for csúcs in csúcsok:
    if csúcs['magasság'] > 1000:
        van = True
        break

if van:
    print('Van 1000 méternél magasabb csúcs.')
