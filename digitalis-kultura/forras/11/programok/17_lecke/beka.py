#!/usr/bin/env python3

békák = ['vöröshasú unka', 'sárgahasú unka',
         'barna ásóbéka', 'barna varangy',
         'zöld varangy', 'zöld levelibéka',
         'gyepi béka', 'mocsári béka',
         'erdei béka', 'tavi béka',
         'kis tavibéka', 'kecskebéka']

import random
def véletlen_béka():
    return random.choice(békák)

class Béka():
    def __init__(self):
        self.faj = véletlen_béka()

    def hangot_ad(self):
        hang = random.choice(['Brekk!', 'Kurutty!'])
        return hang
