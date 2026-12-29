#!/usr/bin/env python3

villamos92 = ['Kiss u.', 'Zöld fasor', 'Piros tér',
              'Malom-patak', 'Puccos u.',
              'Remegő-erdő', 'Fapapucs sgt.']
busz19 = ['Nagy u.', 'Balambér tér', 'Szent Lajos hídja',
          'Által-ér', 'Reghős Bendegúz sz.k.', 'Puccos u.',
          'Remegő-erdő', 'Pöszke-liget']

átszállás = []
for villamosmegálló in villamos92:
    for buszmegálló in busz19:
        if villamosmegálló == buszmegálló and \
           villamosmegálló not in átszállás:
            átszállás.append(villamosmegálló)
            break

print('Átszállási lehetőségek:', ', '.join(átszállás))
