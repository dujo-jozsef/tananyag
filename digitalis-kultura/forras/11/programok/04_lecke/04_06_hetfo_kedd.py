#!/usr/bin/env python3

hiányzók = [[3, 4, 0, 0, 1],
            [2, 3, 0, 0, 0],
            [4, 3, 2, 3, 4],
            [0, 0, 1, 0, 0]]
#A hétfői vagy a keddi napokon hiányoztak többen a négy hét alatt?
hétfői = 0
keddi = 0

for hét in hiányzók:
    hétfői += hét[0]
    keddi += hét[1]

if hétfői > keddi:
    print('Hétfői napokon hiányoznak többen.')
elif hétfői < keddi:
    print('Keddi napokon hiányoznak többen.')
else:
    print('Ugyanannyi a hiányzás a hétfői és keddi napokon.')
