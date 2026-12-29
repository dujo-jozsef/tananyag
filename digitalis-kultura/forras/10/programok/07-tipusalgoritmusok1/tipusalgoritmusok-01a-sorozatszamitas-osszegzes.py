#!/usr/bin/env python3

bevételek = [1,5,2,3,4]

összes = 0
for bevétel in bevételek:
    összes += bevétel #vagy: összes = összes + bevétel
print('Napi bevétel:', összes, 'picula.')
