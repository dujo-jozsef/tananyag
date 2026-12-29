# 1. Elemezd a program működését!
# 2. Módosítsd úgy, hogy a két számjegyű maradékok értékének nagybetűre történő cseréjét a "helyettesit" nevű lista felhasználásával valósítsa meg!

helyettesit  = ['10','A','11','B','12','C','13','D','14','E','15','F']

be_szam      = int(input("Kérek egy pozitív egész számot:  "))
szamjegy_tmb = []
ki_str       = ""
while be_szam > 0:    
  print('maradék:', be_szam % 16)
  szamjegy_tmb.append(str(be_szam % 16))
  be_szam = be_szam // 16
for b in szamjegy_tmb:
  b = b.replace('10', 'A')
  b = b.replace('11', 'B')
  b = b.replace('12', 'C')
  b = b.replace('13', 'D')
  b = b.replace('14', 'E')
  b = b.replace('15', 'F')  
  ki_str = str(b) + ki_str
  
print("Hexadecimális alak: ",ki_str)