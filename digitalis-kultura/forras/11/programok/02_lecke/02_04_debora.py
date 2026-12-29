#!/usr/bin/env python3

ember = {'név': 'Debóra', 'magasság': 167, 'IQ': 131}

for kulcs in ember.keys(): # vagy csak: in ember
    print(kulcs, 'értéke:', ember[kulcs])
print()

for érték in ember.values():
    print(érték)
print()
    
for kulcs, érték in ember.items():
    print(kulcs, 'értéke:', érték)
