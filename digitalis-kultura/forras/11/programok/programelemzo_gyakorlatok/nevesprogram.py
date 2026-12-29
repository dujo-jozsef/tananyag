# 1. Elemezd a program működését!
# 2. Módosítsd úgy a működését, hogy a felhasználó külön adja meg a vezeték- és a keresztnevét!

#!/usr/bin/env python3

import tkinter

class App():
  def __init__(self, master):
    self.kerdes = tkinter.Label(master, text='Hogy hívnak?', pady=10)
    self.kerdes.pack()
    
    self.nev_keret = tkinter.Frame(master)
    self.szoveg_ki = tkinter.Label(self.nev_keret, text='Név', pady=10 )
    self.szoveg_ki.pack(side=tkinter.LEFT, padx=10)
    self.nev_be = tkinter.Entry(self.nev_keret,width=20)
    self.nev_be.pack(side=tkinter.RIGHT, padx=10)  
    self.nev_keret.pack()
    
    self.button = tkinter.Button(master, text='OK', command=self.beolvas)
    self.button.pack()
    
  def beolvas(self):
    name = str(self.nev_be.get())
    if name != '':
       self.kerdes['text'] = f'Szia, {name}!'

foablak = tkinter.Tk()
foablak.geometry("250x150")
foablak.title('A neve')
app = App(foablak)
foablak.mainloop()
