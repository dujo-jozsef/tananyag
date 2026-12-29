#!/usr/bin/env python3

bevételek = [1,5,2,3,4]

holvan = None
for index in range(len(bevételek)):
    if bevételek[index] == 5:
        holvan = index
        break
print('Az ötpiculás fuvar sorszáma:', holvan + 1)
