kacatok = []

kacat = None
while kacat != '':
    kacat = input('Kérek egy kacatot! ')
    if kacat != '':
        kacatok.append(kacat)

for kacat in kacatok:
    print(kacat)
