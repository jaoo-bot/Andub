// Premiacoes por ano. Linhas "ano;item1;detalhe1;item2;detalhe2;item3;detalhe3"
const C=`2026;Fjord;Cristian Mungiu;Minotaur;Andrey Zvyagintsev;La Bola Negra / Fatherland;Javier Calvo and Javier Ambrossi / Paweł Pawlikowski
2025;It Was Just an Accident;Jafar Panahi;Sentimental Value;Joachim Trier;The Secret Agent;Kleber Mendonça Filho
2024;Anora;Sean Baker;All We Imagine as Light;Payal Kapadia;Grand Tour;Miguel Gomes
2023;Anatomy of a Fall;Justine Triet;The Zone of Interest;Jonathan Glazer;The Pot-au-Feu;Tran Anh Hung
2022;Triangle of Sadness;Ruben Östlund;Stars at Noon / Close;Claire Denis / Lukas Dhont;Decision to Leave;Park Chan-wook
2021;Titane;Julia Ducournau;A Hero / Compartment No. 6;Asghar Farhadi / Juho Kuosmanen;Annette;Leos Carax
2020
2019;Parasite;Bong Joon-ho;Atlantics;Mati Diop;Young Ahmed;Jean-Pierre and Luc Dardenne
2018;Shoplifters;Hirokazu Kore-eda;BlacKkKlansman;Spike Lee;Cold War;Paweł Pawlikowski
2017;The Square;Ruben Östlund;BPM (Beats per Minute);Robin Campillo;The Beguiled;Sofia Coppola
2016;I, Daniel Blake;Ken Loach;It’s Only the End of the World;Xavier Dolan;Graduation / Personal Shopper;Cristian Mungiu / Olivier Assayas
2015;Dheepan;Jacques Audiard;Son of Saul;László Nemes;The Assassin;Hou Hsiao-hsien
2014;Winter Sleep;Nuri Bilge Ceylan;The Wonders;Alice Rohrwacher;Foxcatcher;Bennett Miller
2013;Blue Is the Warmest Colour;Abdellatif Kechiche;Inside Llewyn Davis;Joel and Ethan Coen;Heli;Amat Escalante
2012;Amour;Michael Haneke;Reality;Matteo Garrone;Post Tenebras Lux;Carlos Reygadas
2011;The Tree of Life;Terrence Malick;Once Upon a Time in Anatolia / The Kid with a Bike;Nuri Bilge Ceylan / Jean-Pierre and Luc Dardenne;Drive;Nicolas Winding Refn
2010;Uncle Boonmee Who Can Recall His Past Lives;Apichatpong Weerasethakul;Of Gods and Men;Xavier Beauvois;On Tour;Mathieu Amalric
2009;The White Ribbon;Michael Haneke;A Prophet;Jacques Audiard;Kinatay;Brillante Mendoza
2008;The Class;Laurent Cantet;Gomorrah;Matteo Garrone;Three Monkeys;Nuri Bilge Ceylan
2007;4 Months, 3 Weeks and 2 Days;Cristian Mungiu;The Mourning Forest;Naomi Kawase;The Diving Bell and the Butterfly;Julian Schnabel
2006;The Wind That Shakes the Barley;Ken Loach;Flanders;Bruno Dumont;Babel;Alejandro González Iñárritu`.split("\n").map(l=>l.split(";"));
const EM=`2026;The Pitt;HBO Max;Widow’s Bay;Apple TV
2025;The Pitt;HBO Max;The Studio;Apple TV+
2024;Shōgun;FX;Hacks;Max
2023;Succession;HBO;The Bear;FX
2022;Succession;HBO;Ted Lasso;Apple TV+
2021;The Crown;Netflix;Ted Lasso;Apple TV+
2020;Succession;HBO;Schitt’s Creek;Pop TV
2019;Game of Thrones;HBO;Fleabag;Amazon Prime Video
2018;Game of Thrones;HBO;The Marvelous Mrs. Maisel;Amazon Prime Video
2017;The Handmaid’s Tale;Hulu;Veep;HBO
2016;Game of Thrones;HBO;Veep;HBO
2015;Game of Thrones;HBO;Veep;HBO
2014;Breaking Bad;AMC;Modern Family;ABC
2013;Breaking Bad;AMC;Modern Family;ABC
2012;Homeland;Showtime;Modern Family;ABC
2011;Mad Men;AMC;Modern Family;ABC
2010;Mad Men;AMC;Modern Family;ABC
2009;Mad Men;AMC;30 Rock;NBC
2008;Mad Men;AMC;30 Rock;NBC
2007;The Sopranos;HBO;30 Rock;NBC
2006;24;Fox;The Office;NBC`.split("\n").map(l=>l.split(";"));
const GL=`2026;The Pitt;;The Studio;
2025;Shōgun;;Hacks;
2024;Succession;;The Bear;
2023;House of the Dragon;;Abbott Elementary;
2022;Succession;;Hacks;
2021;The Crown;;Schitt’s Creek;
2020;Succession;;Fleabag;
2019;The Americans;;The Kominsky Method;
2018;The Handmaid’s Tale;;The Marvelous Mrs. Maisel;
2017;The Crown;;Atlanta;
2016;Mr. Robot;;Mozart in the Jungle;
2015;The Affair;;Transparent;
2014;Breaking Bad;;Brooklyn Nine-Nine;
2013;Homeland;;Girls;
2012;Homeland;;Modern Family;
2011;Boardwalk Empire;;Glee;
2010;Mad Men;;Glee;
2009;Mad Men;;30 Rock;
2008;Mad Men;;Extras;
2007;Grey’s Anatomy;;Ugly Betty;
2006;Lost;;Desperate Housewives;`.split("\n").map(l=>l.split(";"));
const JB=`2026;Meridiana;Eliana Alves Cruz;Trincheira Tropical;Ruy Castro
2025;Vento em Setembro;Tony Bellotto;O Ouvidor do Brasil: 99 Vezes Tom Jobim;Ruy Castro
2024;Salvar o Fogo;Itamar Vieira Junior;Sempre Paris;Rosa Freire d’Aguiar
2023;Os Perigos do Imperador;Ruy Castro
2022;O Som do Rugido da Onça;Micheliny Verunschk;Também Guardamos Pedras Aqui;Luiza Romão
2021;O Avesso da Pele;Jeferson Tenório;Sagatrissuinorana;João Luiz Guimarães e Nelson Cruz
2020;Torto Arado;Itamar Vieira Junior
2019;O Pai da Menina Morta;Tiago Ferro
2018;O Clube dos Jardineiros de Fumaça;Carol Bensimon
2017;Machado;Silviano Santiago
2016;A Resistência;Julián Fuks
2015;Quarenta Dias;Maria Valéria Rezende
2014;Reprodução;Bernardo Carvalho
2013;O Mendigo que Sabia de Cor os Adágios de Erasmo de Rotterdam;Evandro Affonso Ferreira
2012;Nihonjin;Oscar Nakasato
2011;Ribamar;José Castello
2010;Se Eu Fechar os Olhos Agora;Edney Silvestre
2009;Manual da Paixão Solitária;Moacyr Scliar
2008;O Filho Eterno;Cristóvão Tezza
2007;Desengano;Carlos Nascimento Silva
2006;Cinzas do Norte;Milton Hatoum`.split("\n").map(l=>l.split(";"));
const O=`2026;One Battle After Another;Paul Thomas Anderson;Paul Thomas Anderson;One Battle After Another;Sentimental Value;Norway
2025;Anora;Sean Baker;Sean Baker;Anora;I’m Still Here (Ainda Estou Aqui);Brazil
2024;Oppenheimer;Christopher Nolan;Christopher Nolan;Oppenheimer;The Zone of Interest;United Kingdom
2023;Everything Everywhere All at Once;Daniel Kwan and Daniel Scheinert;Daniel Kwan and Daniel Scheinert;Everything Everywhere All at Once;All Quiet on the Western Front;Germany
2022;CODA;Sian Heder;Jane Campion;The Power of the Dog;Drive My Car;Japan
2021;Nomadland;Chloé Zhao;Chloé Zhao;Nomadland;Another Round;Denmark
2020;Parasite;Bong Joon-ho;Bong Joon-ho;Parasite;Parasite;South Korea
2019;Green Book;Peter Farrelly;Alfonso Cuarón;Roma;Roma;Mexico
2018;The Shape of Water;Guillermo del Toro;Guillermo del Toro;The Shape of Water;A Fantastic Woman;Chile
2017;Moonlight;Barry Jenkins;Damien Chazelle;La La Land;The Salesman;Iran
2016;Spotlight;Tom McCarthy;Alejandro G. Iñárritu;The Revenant;Son of Saul;Hungary
2015;Birdman;Alejandro G. Iñárritu;Alejandro G. Iñárritu;Birdman;Ida;Poland
2014;12 Years a Slave;Steve McQueen;Alfonso Cuarón;Gravity;The Great Beauty;Italy
2013;Argo;Ben Affleck;Ang Lee;Life of Pi;Amour;Austria
2012;The Artist;Michel Hazanavicius;Michel Hazanavicius;The Artist;A Separation;Iran
2011;The King’s Speech;Tom Hooper;Tom Hooper;The King’s Speech;In a Better World;Denmark
2010;The Hurt Locker;Kathryn Bigelow;Kathryn Bigelow;The Hurt Locker;The Secret in Their Eyes;Argentina
2009;Slumdog Millionaire;Danny Boyle;Danny Boyle;Slumdog Millionaire;Departures;Japan
2008;No Country for Old Men;Joel and Ethan Coen;Joel and Ethan Coen;No Country for Old Men;The Counterfeiters;Austria
2007;The Departed;Martin Scorsese;Martin Scorsese;The Departed;The Lives of Others;Germany
2006;Crash;Paul Haggis;Ang Lee;Brokeback Mountain;Tsotsi;South Africa`.split("\n").map(l=>l.split(";"));
const V=`2026;Woman Unknown;May el-Toukhy;Ilya Khrzhanovsky;DAU
2025;Father Mother Sister Brother;Jim Jarmusch;Benny Safdie;The Smashing Machine
2024;The Room Next Door;Pedro Almodóvar;Brady Corbet;The Brutalist
2023;Poor Things;Yorgos Lanthimos;Matteo Garrone;Io Capitano
2022;All the Beauty and the Bloodshed;Laura Poitras;Luca Guadagnino;Bones and All
2021;Happening;Audrey Diwan;Jane Campion;The Power of the Dog
2020;Nomadland;Chloé Zhao;Kiyoshi Kurosawa;Wife of a Spy
2019;Joker;Todd Phillips;Roy Andersson;About Endlessness
2018;Roma;Alfonso Cuarón;Jacques Audiard;The Sisters Brothers
2017;The Shape of Water;Guillermo del Toro;Xavier Legrand;Custody
2016;The Woman Who Left;Lav Diaz;Andrei Konchalovsky / Amat Escalante;Paradise / The Untamed
2015;From Afar;Lorenzo Vigas;Pablo Trapero;The Clan
2014;A Pigeon Sat on a Branch Reflecting on Existence;Roy Andersson;Andrei Konchalovsky;The Postman’s White Nights
2013;Sacro GRA;Gianfranco Rosi;Alexandros Avranas;Miss Violence
2012;Pietà;Kim Ki-duk;Paul Thomas Anderson;The Master
2011;Faust;Aleksandr Sokurov;Shangjun Cai;People Mountain People Sea
2010;Somewhere;Sofia Coppola;Álex de la Iglesia;A Sad Trumpet Ballad
2009;Lebanon;Samuel Maoz;Shirin Neshat;Women Without Men
2008;The Wrestler;Darren Aronofsky;Aleksei Popogrebsky;How I Ended This Summer
2007;Lust, Caution;Ang Lee;Brian De Palma;Redacted
2006;Still Life;Jia Zhangke;Emanuele Crialese;Golden Door`.split("\n").map(l=>l.split(";"));
