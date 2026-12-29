# 1. Elemezd a program működését!
# 2. Módosítsd úgy a működését, hogy a vezetéknevekből és a keresztnevekből külön ki lehessen választani egyet-egyet, a köszöntésnél pedig mindkettő megjelenjen!

#!/usr/bin/env python3

import tkinter

class App():
  def __init__(self, master):
    self.szoveg = tkinter.Label(master, text='Hogy hívnak?', pady=10)
    self.szoveg.pack()    
    
    self.radio_valtozo1 = tkinter. StringVar (value="Kiss")
    radio_keret1 = tkinter.Frame(master)
    radio_1 = tkinter.Radiobutton(radio_keret1,
                        text='Kiss',
                        value='Kiss',
                        variable=self.radio_valtozo1,         
                        command=self.radiovalaszt)
    radio_2 = tkinter.Radiobutton(radio_keret1,
                        text='Nagy',
                        value='Nagy',
                        variable=self.radio_valtozo1,
                        command=self.radiovalaszt)
    radio_3 = tkinter.Radiobutton(radio_keret1,
                        text='Tóth',
                        value='Tóth',
                        variable=self.radio_valtozo1,
                        command=self.radiovalaszt)
    radio_1.pack(anchor='w')
    radio_2.pack(anchor='w')
    radio_3.pack(anchor='w')
    radio_keret1.pack(side='left')

    self.radio_valtozo2 = tkinter. StringVar (value="Amina")
    radio_keret2 = tkinter.Frame(master)
    radio_a = tkinter.Radiobutton(radio_keret2,
                        text='Amina',
                        value='Amina',
                        variable=self.radio_valtozo1,         
                        command=self.radiovalaszt)
    radio_b = tkinter.Radiobutton(radio_keret2,
                        text='Rezső',
                        value='Rezső',
                        variable=self.radio_valtozo1,
                        command=self.radiovalaszt)
    radio_c = tkinter.Radiobutton(radio_keret2,
                        text='Virág',
                        value='Virág',
                        variable=self.radio_valtozo1,
                        command=self.radiovalaszt)
    radio_a.pack(anchor='w')
    radio_b.pack(anchor='w')
    radio_c.pack(anchor='w')
    radio_keret2.pack(side='right')    

  def radiovalaszt(self):  
    self.szoveg['text'] = f'Szia, {self.radio_valtozo1.get()}!'  

foablak = tkinter.Tk()
foablak.geometry("200x150")
foablak.title('Nevek')
app = App(foablak)
foablak.mainloop()
