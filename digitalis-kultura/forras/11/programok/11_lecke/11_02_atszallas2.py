#!/usr/bin/env python3

villamos92 = ['Kiss u.', 'Zöld fasor', 'Piros tér',
              'Malom-patak', 'Puccos u.',
              'Remegő-erdő', 'Fapapucs sgt.']
busz19 = ['Nagy u.', 'Balambér tér', 'Szent Lajos hídja',
          'Által-ér', 'Reghős Bendegúz sz.k.', 'Puccos u.',
          'Remegő-erdő', 'Pöszke-liget']

villamos92_halmaz = set(villamos92)
busz19_halmaz = set(busz19)
átszállás = villamos92_halmaz & busz19_halmaz

print('Átszállási lehetőségek:', ', '.join(átszállás))
