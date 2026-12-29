#!/usr/bin/env python3

libák = [1,5,2,3,4]

holvan = None
for index in range(len(libák)):
    if libák[index] >= 3:
        holvan = index        
        break
print('Az első nagy libát a(z) ', index+1,
      '.napon fogta a róka.', sep='')
