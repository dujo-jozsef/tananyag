#!/usr/bin/env python3

osztály = {'Noémi': {'nem': 'l', 'kor': 15},
           'Dezső': {'nem': 'f', 'kor': 17},
           'Gizella': {'nem': 'l', 'kor': 16},
           'Edömér': {'nem': 'f', 'kor': 16}}

összeg = 0
for tag in osztály:
    összeg += osztály[tag]['kor']

print('Az osztály átlagéletkora', összeg/len(osztály), 'év.')  
