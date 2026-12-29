#!/usr/bin/env python3

hónapok_napjai = [31,28,31,30,31,30,31,31,30,31,30,31]

#mindig használható megoldás
hány_30 = 0
for hónap in hónapok_napjai:
    if hónap == 30:
        hány_30 += 1
print(hány_30, '30 napos hónap van.')

#egyszerû megoldás:
hány_30 = hónapok_napjai.count(30)
print(hány_30, '30 napos hónap van.')

