# 1. Elemezd a program működését!
# 2. Készíts tagfüggvényeket, amelyek visszaadják az áruházak legkisebb és legnagyobb havi bevételét! 
# 3. Írasd ki a képernyőre az áruházak legkisebb és legnagyobb havi bevételeit!

#!/usr/bin/env python3

class Aruhaz:
  def __init__(self, nev, bev):
    self.nev       = nev
    self.bevetelek = list(map(int, bev.split()))

  def havibevetel(self,honap):
    return self.bevetelek[honap]
    
Aruhazak = []
with open('havi_bevetelek.txt') as forras:
  for sor in forras:
    sor = sor.strip().split(', ')
    tanulo = Aruhaz(sor[0], sor[1])
    Aruhazak.append(tanulo)
    
for bolt in Aruhazak:
  print()
  print(bolt.nev)
  for index in range(0,12):
    print(f'{index+1}. hónap bevétele: {bolt.havibevetel(index)} eFt')
