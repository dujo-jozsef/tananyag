csúcsok = [{'név': 'Kékes', 'hegység': 'Mátra', 'magasság': 1014},
           {'név': 'Hidas-bérc', 'hegység': 'Mátra', 'magasság': 971},
           {'név': 'Galya-tető', 'hegység': 'Mátra', 'magasság': 964},
           {'név': 'Szilvási-kő', 'hegység': 'Bükk-vidék', 'magasság': 961},
           {'név': 'Péter hegyese', 'hegység': 'Mátra', 'magasság': 960},
           {'név': 'Kettős-bérc', 'hegység': 'Bükk-vidék', 'magasság': 958},
           {'név': 'Istállós-kő', 'hegység': 'Bükk-vidék', 'magasság': 958}]
#Hány csúcs található a Bükk-vidéken?
bükki_csúcsok = 0

for csúcs in csúcsok:
    if csúcs['hegység'] == 'Bükk-vidék':
        bükki_csúcsok += 1

print('A Bükk-vidék', bükki_csúcsok, 'csúcsa van a listában.')
