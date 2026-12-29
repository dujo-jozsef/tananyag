egyik = input('Mi az egyik csapat neve? ')
egyik_pont = int(input('Hány pontot szerzett? '))
másik = input('Mi a másik csapat neve? ')
másik_pont = int(input('Hány pontot szerzett? '))

print('Az összecsapás eredménye:')
print(egyik, ' - ', másik, sep='')
print(egyik_pont, ':', másik_pont)

if egyik_pont > másik_pont:
    print(egyik, 'nyert.')
elif egyik_pont < másik_pont:
    print(másik, 'nyert.')
else:
    print('Döntetlen.')
