#!/usr/bin/env python3

nagymesterek = [{'név': 'Polgár Judit',
                 'teljesítmény': 'Garri Kaszparov legyõzése',
                 'év': 2002},
                {'név': 'Kempelen törökje',
                 'teljesítmény': 'Napóleon legyõzése (sakkban)',
                 'év': 1809},
                {'név': 'Beth Harmon',
                 'teljesítmény': 'TV-sorozattá lett az "élete"',
                 'év': 2020}]

for nagymester in nagymesterek:
        print(nagymester['név'], ': ',
              nagymester['teljesítmény'], ' (',
              nagymester['év'], ')', sep='')
