#!/usr/bin/env python3

ív = [[1, 1, 1, 1, 0],
      [1, 1, 1, 1, 1],
      [1, 1, 0, 0, 0],
      [0, 1, 1, 1, 1]]

for nap_indexe in range(5):
    e_napon_ennyien_voltak = 0
    for vonós in ív:
        e_napon_ennyien_voltak += vonós[nap_indexe]
    if e_napon_ennyien_voltak == 4:
        print('A(z) ', nap_indexe+1,
              '. napon mindenki jelen volt.', sep='')

        
