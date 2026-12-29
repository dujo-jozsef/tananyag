-- phpMyAdmin SQL Dump
-- version 4.9.0.1
-- https://www.phpmyadmin.net/
--
-- Gép: localhost
-- Létrehozás ideje: 2021. Júl 16. 10:59
-- Kiszolgáló verziója: 10.1.48-MariaDB-0+deb9u2
-- PHP verzió: 7.2.34-18+0~20210223.60+debian9~1.gbpb21322

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET AUTOCOMMIT = 0;
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Adatbázis: `varosok`
--

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `megye`
--

CREATE TABLE `megye` (
  `azonosito` int(11) NOT NULL,
  `nev` varchar(30) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `megyeszekhely` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- A tábla adatainak kiíratása `megye`
--

INSERT INTO `megye` (`azonosito`, `nev`, `megyeszekhely`) VALUES
(1, 'Békés', 32),
(2, 'Hajdú-Bihar', 62),
(3, 'Heves', 78),
(4, 'Győr-Moson-Sopron', 105),
(5, 'Somogy', 136),
(6, 'Bács-Kiskun', 141),
(7, 'Borsod-Abaúj-Zemplén', 195),
(8, 'Szabolcs-Szatmár-Bereg', 216),
(9, 'Baranya', 235),
(10, 'Nógrád', 256),
(11, 'Csongrád-Csanád', 277),
(12, 'Fejér', 279),
(13, 'Tolna', 280),
(14, 'Jász-Nagykun-Szolnok', 292),
(15, 'Vas', 293),
(16, 'Komárom-Esztergom', 300),
(17, 'Veszprém', 335),
(18, 'Zala', 340),
(19, 'Pest', 48);

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `varos`
--

CREATE TABLE `varos` (
  `azonosito` int(11) NOT NULL,
  `nev` varchar(30) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `terulet` double DEFAULT NULL,
  `lelekszam` int(11) DEFAULT NULL,
  `megyeijogu` tinyint(1) DEFAULT NULL,
  `megyeazonosito` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- A tábla adatainak kiíratása `varos`
--

INSERT INTO `varos` (`azonosito`, `nev`, `terulet`, `lelekszam`, `megyeijogu`, `megyeazonosito`) VALUES
(1, 'Aba', 88.05, 4, 0, 12),
(2, 'Abádszalók', 132.23, 4, 0, 14),
(3, 'Abaújszántó', 47.39, 2, 0, 7),
(4, 'Abony', 127.97, 14, 0, 19),
(5, 'Ács', 103.83, 6, 0, 16),
(6, 'Adony', 61.05, 3, 0, 12),
(7, 'Ajak', 24.76, 3, 0, 8),
(8, 'Ajka', 95.05, 27, 0, 17),
(9, 'Albertirsa', 73, 12, 0, 19),
(10, 'Alsózsolca', 26.02, 5, 0, 7),
(11, 'Aszód', 16.2, 6, 0, 19),
(12, 'Bábolna', 33.55, 3, 0, 16),
(13, 'Bácsalmás', 108.32, 6, 0, 6),
(14, 'Badacsonytomaj', 32.71, 2, 0, 17),
(15, 'Baja', 177.89, 34, 0, 6),
(16, 'Baktalórántháza', 35.24, 3, 0, 8),
(17, 'Balassagyarmat', 23.33, 14, 0, 10),
(18, 'Balatonalmádi', 49.88, 9, 0, 17),
(19, 'Balatonboglár', 32.04, 5, 0, 5),
(20, 'Balatonföldvár', 15.32, 2, 0, 5),
(21, 'Balatonfüred', 46.45, 12, 0, 17),
(22, 'Balatonfűzfő', 9.25, 4, 0, 17),
(23, 'Balatonkenese', 44.18, 2, 0, 17),
(24, 'Balatonlelle', 43.23, 5, 0, 5),
(25, 'Balkány', 90, 6, 0, 8),
(26, 'Balmazújváros', 205.44, 17, 0, 2),
(27, 'Barcs', 122.9, 10, 0, 5),
(28, 'Bátaszék', 63.57, 6, 0, 13),
(29, 'Bátonyterenye', 78.92, 11, 0, 10),
(30, 'Battonya', 145.71, 5, 0, 1),
(31, 'Békés', 127.23, 18, 0, 1),
(32, 'Békéscsaba', 193.93, 58, 1, 1),
(33, 'Bélapátfalva', 36.63, 2, 0, 3),
(34, 'Beled', 26.47, 2, 0, 4),
(35, 'Berettyóújfalu', 171.01, 14, 0, 2),
(36, 'Berhida', 42.72, 5, 0, 17),
(37, 'Besenyszög', 138.08, 3, 0, 14),
(38, 'Biatorbágy', 44.12, 13, 0, 19),
(39, 'Bicske', 77.08, 11, 0, 12),
(40, 'Biharkeresztes', 49.26, 4, 0, 2),
(41, 'Bodajk', 28.98, 3, 0, 12),
(42, 'Bóly', 25.38, 3, 0, 9),
(43, 'Bonyhád', 72.14, 12, 0, 13),
(44, 'Borsodnádasd', 28.07, 3, 0, 7),
(45, 'Budakalász', 15.17, 11, 0, 19),
(46, 'Budakeszi', 37.1, 14, 0, 19),
(47, 'Budaörs', 23.59, 28, 0, 19),
(48, 'Budapest', 525.14, 1, 0, 1),
(49, 'Bük', 20.86, 3, 0, 15),
(50, 'Cegléd', 244.87, 35, 0, 19),
(51, 'Celldömölk', 52.39, 10, 0, 15),
(52, 'Cigánd', 56.76, 3, 0, 7),
(53, 'Csákvár', 118.76, 5, 0, 12),
(54, 'Csanádpalota', 77.92, 2, 0, 11),
(55, 'Csenger', 36.16, 4, 0, 8),
(56, 'Csepreg', 49.54, 3, 0, 15),
(57, 'Csongrád', 173.89, 16, 0, 11),
(58, 'Csorna', 91.95, 10, 0, 4),
(59, 'Csorvás', 90.18, 4, 0, 1),
(60, 'Csurgó', 59.42, 4, 0, 5),
(61, 'Dabas', 165.99, 17, 0, 19),
(62, 'Debrecen', 461.66, 201, 1, 2),
(63, 'Demecser', 36.98, 4, 0, 8),
(64, 'Derecske', 103.59, 8, 0, 2),
(65, 'Dévaványa', 216.55, 7, 0, 1),
(66, 'Devecser', 64.11, 4, 0, 17),
(67, 'Diósd', 5.75, 10, 0, 19),
(68, 'Dombóvár', 78.48, 18, 0, 13),
(69, 'Dombrád', 51.84, 3, 0, 8),
(70, 'Dorog', 11.54, 11, 0, 16),
(71, 'Dunaföldvár', 111.42, 8, 0, 13),
(72, 'Dunaharaszti', 29.17, 22, 0, 19),
(73, 'Dunakeszi', 31.06, 43, 0, 19),
(74, 'Dunaújváros', 52.67, 44, 1, 12),
(75, 'Dunavarsány', 22.52, 8, 0, 19),
(76, 'Dunavecse', 66.77, 3, 0, 6),
(77, 'Edelény', 56.82, 9, 0, 7),
(78, 'Eger', 92.21, 52, 1, 3),
(79, 'Elek', 54.91, 4, 0, 1),
(80, 'Emőd', 49.37, 4, 0, 7),
(81, 'Encs', 25.8, 6, 0, 7),
(82, 'Enying', 82.78, 6, 0, 12),
(83, 'Ercsi', 65.31, 8, 0, 12),
(84, 'Érd', 63.31, 68, 1, 19),
(85, 'Esztergom', 100.11, 28, 0, 16),
(86, 'Fegyvernek', 71.48, 6, 0, 14),
(87, 'Fehérgyarmat', 52.46, 7, 0, 8),
(88, 'Felsőzsolca', 16.25, 6, 0, 7),
(89, 'Fertőd', 48.55, 3, 0, 4),
(90, 'Fertőszentmiklós', 39.38, 3, 0, 4),
(91, 'Fonyód', 53.55, 4, 0, 5),
(92, 'Fót', 37.4, 20, 0, 19),
(93, 'Füzesabony', 46.34, 7, 0, 3),
(94, 'Füzesgyarmat', 127.34, 5, 0, 1),
(95, 'Gárdony', 63.5, 11, 0, 12),
(96, 'Göd', 24.44, 19, 0, 19),
(97, 'Gödöllő', 61.93, 32, 0, 19),
(98, 'Gönc', 37.27, 1, 0, 7),
(99, 'Gyál', 24.93, 23, 0, 19),
(100, 'Gyomaendrőd', 303.94, 12, 0, 1),
(101, 'Gyömrő', 26.51, 18, 0, 19),
(102, 'Gyöngyös', 55.31, 29, 0, 3),
(103, 'Gyöngyöspata', 60.75, 2, 0, 3),
(104, 'Gyönk', 38.11, 1, 0, 13),
(105, 'Győr', 174.62, 132, 1, 4),
(106, 'Gyula', 255.79, 29, 0, 1),
(107, 'Hajdúböszörmény', 370.74, 30, 0, 2),
(108, 'Hajdúdorog', 100.64, 8, 0, 2),
(109, 'Hajdúhadház', 87.82, 12, 0, 2),
(110, 'Hajdúnánás', 259.64, 16, 0, 2),
(111, 'Hajdúsámson', 69.47, 13, 0, 2),
(112, 'Hajdúszoboszló', 238.62, 24, 0, 2),
(113, 'Hajós', 89.92, 2, 0, 6),
(114, 'Halásztelek', 8.64, 11, 0, 19),
(115, 'Harkány', 25.69, 4, 0, 9),
(116, 'Hatvan', 66.31, 20, 0, 3),
(117, 'Herend', 19.56, 3, 0, 17),
(118, 'Heves', 99.31, 10, 0, 3),
(119, 'Hévíz', 8.3, 4, 0, 18),
(120, 'Hódmezővásárhely', 487.98, 43, 1, 11),
(121, 'Ibrány', 60.43, 6, 0, 8),
(122, 'Igal', 36.06, 1, 0, 5),
(123, 'Isaszeg', 54.83, 11, 0, 19),
(124, 'Izsák', 113.76, 5, 0, 6),
(125, 'Jánoshalma', 132.21, 8, 0, 6),
(126, 'Jánosháza', 23.41, 2, 0, 15),
(127, 'Jánossomorja', 148.94, 6, 0, 4),
(128, 'Jászapáti', 78.16, 8, 0, 14),
(129, 'Jászárokszállás', 77.17, 7, 0, 14),
(130, 'Jászberény', 221.35, 27, 0, 14),
(131, 'Jászfényszaru', 76.16, 6, 0, 14),
(132, 'Jászkisér', 130.11, 5, 0, 14),
(133, 'Kaba', 95.04, 5, 0, 2),
(134, 'Kadarkút', 39.74, 2, 0, 5),
(135, 'Kalocsa', 53.18, 15, 0, 6),
(136, 'Kaposvár', 113.59, 61, 1, 5),
(137, 'Kapuvár', 96.05, 10, 0, 4),
(138, 'Karcag', 368.63, 19, 0, 14),
(139, 'Kazincbarcika', 36.64, 25, 0, 7),
(140, 'Kecel', 114.48, 8, 0, 6),
(141, 'Kecskemét', 322.57, 110, 1, 6),
(142, 'Kemecse', 38.94, 4, 0, 8),
(143, 'Kenderes', 111.24, 4, 0, 14),
(144, 'Kerekegyháza', 81.28, 6, 0, 6),
(145, 'Kerepes', 24.08, 10, 0, 19),
(146, 'Keszthely', 75.98, 19, 0, 18),
(147, 'Kisbér', 52.17, 5, 0, 16),
(148, 'Kisköre', 68.42, 2, 0, 3),
(149, 'Kiskőrös', 102.23, 13, 0, 6),
(150, 'Kiskunfélegyháza', 256.3, 29, 0, 6),
(151, 'Kiskunhalas', 227.58, 27, 0, 6),
(152, 'Kiskunmajsa', 222.27, 10, 0, 6),
(153, 'Kistarcsa', 11.02, 13, 0, 19),
(154, 'Kistelek', 69.19, 6, 0, 11),
(155, 'Kisújszállás', 205.27, 10, 0, 14),
(156, 'Kisvárda', 35.9, 15, 0, 8),
(157, 'Komádi', 144.65, 5, 0, 2),
(158, 'Komárom', 69.91, 19, 0, 16),
(159, 'Komló', 46.55, 22, 0, 9),
(160, 'Kondoros', 81.84, 4, 0, 1),
(161, 'Kozármisleny', 14.45, 6, 0, 9),
(162, 'Körmend', 52.79, 11, 0, 15),
(163, 'Körösladány', 123.79, 4, 0, 1),
(164, 'Kőszeg', 54.66, 11, 0, 15),
(165, 'Kunhegyes', 148.93, 7, 0, 14),
(166, 'Kunszentmárton', 143.65, 7, 0, 14),
(167, 'Kunszentmiklós', 172.11, 8, 0, 6),
(168, 'Lábatlan', 26.37, 4, 0, 16),
(169, 'Lajosmizse', 164.66, 11, 0, 6),
(170, 'Lébény', 81.39, 3, 0, 4),
(171, 'Lengyeltóti', 39.57, 2, 0, 5),
(172, 'Lenti', 73.79, 7, 0, 18),
(173, 'Létavértes', 116.61, 7, 0, 2),
(174, 'Letenye', 41.74, 3, 0, 18),
(175, 'Lőrinci', 23.53, 5, 0, 3),
(176, 'Maglód', 22.38, 12, 0, 19),
(177, 'Mágocs', 42.54, 2, 0, 9),
(178, 'Makó', 229.23, 22, 0, 11),
(179, 'Mándok', 28.91, 3, 0, 8),
(180, 'Marcali', 104.4, 11, 0, 5),
(181, 'Máriapócs', 22.09, 2, 0, 8),
(182, 'Martfű', 23.08, 6, 0, 14),
(183, 'Martonvásár', 31.25, 5, 0, 12),
(184, 'Mátészalka', 41.4, 16, 0, 8),
(185, 'Medgyesegyháza', 64.29, 3, 0, 1),
(186, 'Mélykút', 123.47, 4, 0, 6),
(187, 'Mezőberény', 118.53, 9, 0, 1),
(188, 'Mezőcsát', 103.09, 5, 0, 7),
(189, 'Mezőhegyes', 155.44, 4, 0, 1),
(190, 'Mezőkeresztes', 74.26, 3, 0, 7),
(191, 'Mezőkovácsháza', 62.59, 5, 0, 1),
(192, 'Mezőkövesd', 100.49, 16, 0, 7),
(193, 'Mezőtúr', 289.72, 16, 0, 14),
(194, 'Mindszent', 59.35, 6, 0, 11),
(195, 'Miskolc', 236.67, 154, 1, 7),
(196, 'Mohács', 112.23, 17, 0, 9),
(197, 'Monor', 46.79, 18, 0, 19),
(198, 'Mór', 108.61, 13, 0, 12),
(199, 'Mórahalom', 83.14, 6, 0, 11),
(200, 'Mosonmagyaróvár', 83.78, 33, 0, 4),
(201, 'Nádudvar', 225.91, 8, 0, 2),
(202, 'Nagyatád', 70.6, 10, 0, 5),
(203, 'Nagybajom', 108.06, 3, 0, 5),
(204, 'Nagyecsed', 43.85, 6, 0, 8),
(205, 'Nagyhalász', 44.3, 5, 0, 8),
(206, 'Nagykálló', 68.52, 9, 0, 8),
(207, 'Nagykanizsa', 148.4, 46, 1, 18),
(208, 'Nagykáta', 81.61, 12, 0, 19),
(209, 'Nagykőrös', 227.94, 23, 0, 19),
(210, 'Nagymányok', 10.68, 2, 0, 13),
(211, 'Nagymaros', 34.37, 4, 0, 19),
(212, 'Nyékládháza', 24.67, 4, 0, 7),
(213, 'Nyergesújfalu', 39.63, 7, 0, 16),
(214, 'Nyíradony', 96.56, 7, 0, 2),
(215, 'Nyírbátor', 66.74, 11, 0, 8),
(216, 'Nyíregyháza', 274.54, 116, 1, 8),
(217, 'Nyírlugos', 58.38, 2, 0, 8),
(218, 'Nyírmada', 38.8, 4, 0, 8),
(219, 'Nyírtelek', 67.92, 6, 0, 8),
(220, 'Ócsa', 81.66, 9, 0, 19),
(221, 'Onga', 31.49, 4, 0, 7),
(222, 'Orosháza', 202.22, 27, 0, 1),
(223, 'Oroszlány', 75.86, 18, 0, 16),
(224, 'Ózd', 91.8, 32, 0, 7),
(225, 'Őrbottyán', 27.38, 7, 0, 19),
(226, 'Őriszentpéter', 33.56, 1, 0, 15),
(227, 'Örkény', 36.44, 4, 0, 19),
(228, 'Pacsa', 22.71, 1, 0, 18),
(229, 'Paks', 154.08, 18, 0, 13),
(230, 'Pálháza', 6.75, 1, 0, 7),
(231, 'Pannonhalma', 29.57, 4, 0, 4),
(232, 'Pápa', 91.62, 30, 0, 17),
(233, 'Pásztó', 72.6, 9, 0, 10),
(234, 'Pécel', 43.63, 16, 0, 19),
(235, 'Pécs', 162.77, 142, 1, 9),
(236, 'Pécsvárad', 36.03, 3, 0, 9),
(237, 'Pétervására', 33.87, 2, 0, 3),
(238, 'Pilis', 47.35, 11, 0, 19),
(239, 'Piliscsaba', 25.57, 8, 0, 19),
(240, 'Pilisvörösvár', 24.3, 14, 0, 19),
(241, 'Polgár', 97.44, 8, 0, 2),
(242, 'Polgárdi', 72.16, 6, 0, 12),
(243, 'Pomáz', 49.03, 17, 0, 19),
(244, 'Pusztaszabolcs', 51.67, 5, 0, 12),
(245, 'Putnok', 34.72, 6, 0, 7),
(246, 'Püspökladány', 186.94, 13, 0, 2),
(247, 'Rácalmás', 40.64, 4, 0, 12),
(248, 'Ráckeve', 64.09, 10, 0, 19),
(249, 'Rakamaz', 42.63, 4, 0, 8),
(250, 'Rákóczifalva', 35.94, 5, 0, 14),
(251, 'Répcelak', 13.82, 2, 0, 15),
(252, 'Rétság', 19.81, 2, 0, 10),
(253, 'Rudabánya', 16.46, 2, 0, 7),
(254, 'Sajóbábony', 13.43, 2, 0, 7),
(255, 'Sajószentpéter', 34.85, 11, 0, 7),
(256, 'Salgótarján', 97.97, 33, 1, 10),
(257, 'Sándorfalva', 55.77, 8, 0, 11),
(258, 'Sárbogárd', 189.33, 11, 0, 12),
(259, 'Sarkad', 125.57, 9, 0, 1),
(260, 'Sárospatak', 139.09, 11, 0, 7),
(261, 'Sárvár', 64.65, 15, 0, 15),
(262, 'Sásd', 14.88, 2, 0, 9),
(263, 'Sátoraljaújhely', 73.45, 13, 0, 7),
(264, 'Sellye', 25.18, 2, 0, 9),
(265, 'Siklós', 50.92, 8, 0, 9),
(266, 'Simontornya', 33.83, 3, 0, 13),
(267, 'Siófok', 124.66, 25, 0, 5),
(268, 'Solt', 132.67, 6, 0, 6),
(269, 'Soltvadkert', 108.86, 7, 0, 6),
(270, 'Sopron', 169.04, 62, 1, 4),
(271, 'Sülysáp', 47.19, 8, 0, 19),
(272, 'Sümeg', 64.13, 6, 0, 17),
(273, 'Szabadszállás', 164.62, 6, 0, 6),
(274, 'Szarvas', 161.57, 15, 0, 1),
(275, 'Százhalombatta', 28.06, 18, 0, 19),
(276, 'Szécsény', 45.67, 5, 0, 10),
(277, 'Szeged', 280.99, 160, 1, 11),
(278, 'Szeghalom', 217.13, 8, 0, 1),
(279, 'Székesfehérvár', 170.89, 96, 1, 12),
(280, 'Szekszárd', 96.28, 31, 1, 13),
(281, 'Szendrő', 53.56, 4, 0, 7),
(282, 'Szentendre', 43.82, 26, 0, 19),
(283, 'Szentes', 353.25, 26, 0, 11),
(284, 'Szentgotthárd', 67.73, 8, 0, 15),
(285, 'Szentlőrinc', 27.81, 6, 0, 9),
(286, 'Szerencs', 36.68, 8, 0, 7),
(287, 'Szigethalom', 9.12, 17, 0, 19),
(288, 'Szigetszentmiklós', 45.65, 39, 0, 19),
(289, 'Szigetvár', 39.52, 10, 0, 9),
(290, 'Szikszó', 36.23, 5, 0, 7),
(291, 'Szob', 17.97, 2, 0, 19),
(292, 'Szolnok', 187.24, 71, 1, 14),
(293, 'Szombathely', 97.5, 78, 1, 15),
(294, 'Tab', 25.86, 4, 0, 5),
(295, 'Tamási', 111.95, 7, 0, 13),
(296, 'Tápiószele', 36.99, 5, 0, 19),
(297, 'Tapolca', 63.46, 14, 0, 17),
(298, 'Tát', 12.06, 5, 0, 16),
(299, 'Tata', 78.11, 23, 0, 16),
(300, 'Tatabánya', 91.42, 65, 1, 16),
(301, 'Téglás', 38.33, 6, 0, 2),
(302, 'Tét', 56.35, 4, 0, 4),
(303, 'Tiszacsege', 136.4, 4, 0, 2),
(304, 'Tiszaföldvár', 80.34, 10, 0, 14),
(305, 'Tiszafüred', 162.19, 10, 0, 14),
(306, 'Tiszakécske', 133.27, 12, 0, 6),
(307, 'Tiszalök', 58.73, 5, 0, 8),
(308, 'Tiszaújváros', 46.04, 15, 0, 7),
(309, 'Tiszavasvári', 128.54, 12, 0, 8),
(310, 'Tokaj', 28.2, 3, 0, 7),
(311, 'Tolna', 71.07, 11, 0, 13),
(312, 'Tompa', 81.57, 4, 0, 6),
(313, 'Tótkomlós', 125.05, 5, 0, 1),
(314, 'Tököl', 38.49, 10, 0, 19),
(315, 'Törökbálint', 29.4, 14, 0, 19),
(316, 'Törökszentmiklós', 185.16, 19, 0, 14),
(317, 'Tura', 55.92, 7, 0, 19),
(318, 'Túrkeve', 236.52, 8, 0, 14),
(319, 'Újfehértó', 140.88, 12, 0, 8),
(320, 'Újhartyán', 22.43, 2, 0, 19),
(321, 'Újkígyós', 54.92, 4, 0, 1),
(322, 'Újszász', 58.2, 5, 0, 14),
(323, 'Üllő', 48.1, 12, 0, 19),
(324, 'Vác', 61.6, 32, 0, 19),
(325, 'Vaja', 28.61, 3, 0, 8),
(326, 'Vámospércs', 58.2, 5, 0, 2),
(327, 'Várpalota', 77.26, 19, 0, 17),
(328, 'Vásárosnamény', 65.67, 8, 0, 8),
(329, 'Vasvár', 55.1, 4, 0, 15),
(330, 'Vecsés', 36.17, 21, 0, 19),
(331, 'Velence', 33.37, 6, 0, 12),
(332, 'Vép', 32.89, 3, 0, 15),
(333, 'Veresegyház', 28.56, 19, 0, 19),
(334, 'Verpelét', 53.18, 3, 0, 3),
(335, 'Veszprém', 126.9, 59, 1, 17),
(336, 'Vésztő', 125.7, 6, 0, 1),
(337, 'Villány', 22.02, 2, 0, 9),
(338, 'Visegrád', 33.27, 1, 0, 19),
(339, 'Záhony', 6.94, 4, 0, 8),
(340, 'Zalaegerszeg', 102.46, 57, 1, 18),
(341, 'Zalakaros', 17.17, 1, 0, 18),
(342, 'Zalalövő', 52.64, 2, 0, 18),
(343, 'Zalaszentgrót', 74.65, 6, 0, 18),
(344, 'Zamárdi', 45.15, 2, 0, 5),
(345, 'Zirc', 37.4, 6, 0, 17),
(346, 'Zsámbék', 33.66, 5, 0, 19);

--
-- Indexek a kiírt táblákhoz
--

--
-- A tábla indexei `megye`
--
ALTER TABLE `megye`
  ADD PRIMARY KEY (`azonosito`);

--
-- A tábla indexei `varos`
--
ALTER TABLE `varos`
  ADD PRIMARY KEY (`azonosito`),
  ADD KEY `megyeazonosito` (`megyeazonosito`);

--
-- A kiírt táblák AUTO_INCREMENT értéke
--

--
-- AUTO_INCREMENT a táblához `varos`
--
ALTER TABLE `varos`
  MODIFY `azonosito` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=347;

--
-- Megkötések a kiírt táblákhoz
--

--
-- Megkötések a táblához `varos`
--
ALTER TABLE `varos`
  ADD CONSTRAINT `varos_ibfk_1` FOREIGN KEY (`megyeazonosito`) REFERENCES `megye` (`azonosito`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
