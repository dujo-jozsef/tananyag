kacatok = []

kacat = None
while kacat != '':
    kacat = input('Kérek egy kacatot! ')
    if kacat != '':
        kacatok.append(kacat)

kacatok_felsorolva = ', '.join(kacatok)  
print('A kacatjaim: ', kacatok_felsorolva, '.', sep='')
