#!/usr/bin/env python3

osztály = [["Noémi", "l", 15, "noemi@hipp.hopp"],
           ["Dezső", "f", 17, "dezso2@nyikk.nyekk"],
           ["Gizella", "l", 16, "gizi@pikk.pakk"],
           ["Edömér", "f", 16, "edo@itt.ott"]]

összeg = 0
for tag in osztály:
    összeg += tag[2]

print('Az osztály átlagéletkora', összeg/len(osztály), 'év.')
