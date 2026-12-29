CREATE DATABASE varosok;

CREATE TABLE varos (
	azonosito INTEGER AUTO_INCREMENT PRIMARY KEY,
	nev VARCHAR(30),
	terulet DOUBLE,
	lelekszam INTEGER,
	megyeijogu LOGICAL,
	megyeazonosito INTEGER);
CREATE TABLE megye (
	azonosito INTEGER AUTO_INCREMENT PRIMARY KEY,
	nev VARCHAR(30),
	megyeszekhelyazonosito INTEGER);

ALTER TABLE varos
ADD FOREIGN KEY (megyeazonosito) REFERENCES megye (azonosito);
