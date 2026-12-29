#!/usr/bin/env python3

mondat = ['Én', 'elmentem', 'a', 'vásárba', 'fél', 'pénzen.']

névelők = ['a', 'az', 'egy']

for szó in mondat:
    if szó in névelők:
        print('Van a mondatban névelő.')
        
