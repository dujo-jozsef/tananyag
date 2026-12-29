#!/usr/bin/env python3

import beka

print(', '.join(beka.békák))

print(beka.véletlen_béka())

kedvenc = beka.Béka()
print(kedvenc.faj, 'megszólal:', kedvenc.hangot_ad())



