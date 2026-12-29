#!/usr/bin/env python3

bevételek = [[130,156,231,112,96,311,231],
              [29,15,210,11,191,14,302],
              [143,222,98,101,184,201,87],
              [133,132,182,121,148,199,187]]

legnagyobb_különbség = 0
legnagyobb_különbség_helye = None
for index in range(len(bevételek)):
    különbség  = max(bevételek[index]) - min(bevételek[index])
    if különbség > legnagyobb_különbség:
        legnagyobb_különbség = különbség
        legnagyobb_különbség_helye = index

print('A legnagyobb különbség:', legnagyobb_különbség, 'ami ebben a boltban volt:', legnagyobb_különbség_helye+1)
        
        
        
    
