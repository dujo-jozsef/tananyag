#!/usr/bin/env python3

def névelő(szó):
    magánhangzók = ['a', 'á', 'e', 'é', 'i', 'í', 'o', 'ó',
                    'ö', 'ő', 'u', 'ú', 'ü', 'ű']
    if szó[0] in magánhangzók:
        return 'az'
    else:
        return 'a'

print(névelő('ló'), 'ló')
        

