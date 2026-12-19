/* GREEDY QUESTIONS
   Each day is 5 questions. Day 1 runs on LAUNCH_DATE, day 2 the day after, and so on.
   When the list runs out it starts again, so keep adding days to the end.

   q(category, question, low end, high end, step, unit, answer, hint value, hint label, fun fact)
   - The answer must be reachable: (answer - low end) must divide evenly by step.
   - Don't put the answer in the middle of the scale every time.
   - unit: "year", "$", "$M", or any word to show after the number ("ft", "days"...). */
const LAUNCH_DATE = "2026-12-18";   // change this to the day you go live (YYYY-MM-DD)

const q = (cat, text, min, max, step, unit, answer, hint, hintLabel, fact) =>
  ({ cat, text, min, max, step, unit, answer, hint, hintLabel, fact });

const PRACTICE = [
  q("Year","What year did Disneyland open in California?",1900,2000,1,"year",1955,1931,"Empire State Building opens, 1931","It opened on July 17, 1955, in Anaheim."),
  q("Games","How many dots are there in total on a pair of dice?",5,150,1,"dots",42,12,"Double-six domino, 12","Each die adds up to 21."),
  q("Places","How tall is Mount Kilimanjaro, in meters?",1000,10000,5,"m",5895,4806,"Mont Blanc, about 4,806 m","It's the highest mountain in Africa."),
  q("Language","How many letters are in the Hawaiian alphabet, counting the ʻokina?",5,60,1,"letters",13,26,"English, 26","Five vowels, seven consonants and the ʻokina."),
  q("Objects","How many pounds does the Liberty Bell weigh?",200,8000,10,"lb",2080,1000,"Concert grand piano, about 1,000 lb","It's mostly copper, with about a quarter tin.")
];

const DAYS = [
 [ // 1
  q("Year","What year was the first YouTube video uploaded?",1995,2020,1,"year",2005,2001,"First iPod, 2001","\"Me at the zoo\" went up on April 23, 2005. It's 19 seconds long."),
  q("Movies","How many minutes long is Avengers: Endgame?",60,240,1,"min",181,81,"Toy Story, 81 min","Three hours and one minute."),
  q("Sports","How long is an NBA court, in feet?",50,200,1,"ft",94,60,"Bowling lane, 60 ft","It's 94 feet long and 50 feet wide."),
  q("Price tag","What did the cheapest iPhone cost when the first one launched in 2007?",100,1500,1,"$",499,299,"Original Xbox, $299","That was the 4GB model. Apple dropped it within months."),
  q("Body","How many bones are in an adult human body?",0,500,1,"bones",206,32,"Adult teeth, 32","Babies start with more. Many fuse as you grow.")
 ],[ // 2
  q("Year","What year could the public first play Minecraft?",1998,2022,1,"year",2009,2006,"Roblox launches, 2006","Markus Persson posted an early build in May 2009."),
  q("Places","How many steps do you climb from the ground to the Statue of Liberty's crown?",50,1000,1,"steps",377,215,"Pedestal only, 215","The last 162 are a tight spiral staircase."),
  q("Places","How tall is the Eiffel Tower, in meters?",100,900,1,"m",330,147,"Great Pyramid when built, 147 m","A new antenna in 2022 took it to 330 m."),
  q("Music","How many keys are on a standard piano?",20,200,1,"keys",88,47,"Concert harp strings, 47","52 are white and 36 are black."),
  q("Price tag","What did the original Game Boy cost in the US in 1989, to the nearest dollar?",20,400,1,"$",90,200,"Nintendo 64, $200","It was $89.99, with Tetris in the box.")
 ],[ // 3
  q("Year","What year did the Berlin Wall fall?",1950,2010,1,"year",1989,1969,"First Moon landing, 1969","The border opened on November 9, 1989."),
  q("Places","How many stories does the Empire State Building have?",0,200,1,"stories",102,8,"Leaning Tower of Pisa, 8","It was finished in 1931 and stayed the world's tallest for about 40 years."),
  q("Sports","How long is a tennis court, in feet?",30,200,1,"ft",78,59,"Volleyball court, 59 ft","Singles and doubles courts are the same length."),
  q("Games","How many Pokémon were in the original Red and Blue games?",0,500,1,"Pokémon",151,32,"Chess pieces, 32","Number 151 is Mew, which was hidden in the code."),
  q("Space","How many Earth days does Mars take to go around the Sun?",100,1500,1,"days",687,365,"Earth, 365 days","A year on Mars is nearly two of ours.")
 ],[ // 4
  q("Year","What year did the Titanic sink?",1850,1950,1,"year",1912,1889,"Eiffel Tower opens, 1889","It went down on April 15, 1912, on its first voyage."),
  q("Places","How tall is Mount Everest, in feet?",10000,50000,1,"ft",29032,14410,"Mount Rainier, 14,410 ft","China and Nepal agreed on this height in 2020."),
  q("Price tag","What did the first PlayStation cost when it launched in the US?",50,1000,1,"$",299,90,"Original Game Boy, $90","At E3 1995 a Sony executive walked on stage, said \"299\" and left."),
  q("Games","How many tiles are in an English Scrabble set?",20,300,1,"tiles",100,28,"Domino set, 28","98 letters and two blanks."),
  q("Science","How many elements are on the periodic table?",50,300,1,"elements",118,79,"Gold is number 79","Number 118, oganesson, got its name in 2016.")
 ],[ // 5
  q("Year","What year was Google founded?",1980,2015,1,"year",1998,1994,"Amazon founded, 1994","Larry Page and Sergey Brin had been working on it at Stanford since 1996."),
  q("Places","How long is the Golden Gate Bridge's main span, in feet?",1000,10000,10,"ft",4200,1600,"Brooklyn Bridge, about 1,600 ft","It was the world's longest span until 1964."),
  q("Sports","How many double stitches are on an official MLB baseball?",30,400,1,"stitches",108,54,"Outs in nine innings, 54","Every ball is sewn by hand."),
  q("Movies","How many minutes long is The Godfather?",60,240,1,"min",175,88,"The Lion King (1994), 88 min","Just under three hours."),
  q("Space","How far away is the Moon on average, in thousands of miles?",50,1000,1,"thousand mi",239,100,"Four laps of the equator, 100","All the other planets would just about fit in the gap.")
 ],[ // 6
  q("Year","What year was the first Super Bowl played?",1930,2000,1,"year",1967,1945,"World War II ends, 1945","The Packers beat the Chiefs 35 to 10."),
  q("Sports","What's the heaviest bowling ball allowed, in pounds?",4,40,1,"lb",16,9,"Gallon of milk, about 9 lb","There is no minimum weight."),
  q("Places","How tall is the Burj Khalifa, in meters?",200,1500,1,"m",828,330,"Eiffel Tower, 330 m","It has been the world's tallest building since 2010."),
  q("TV","How many episodes of Breaking Bad are there?",10,200,1,"episodes",62,73,"Game of Thrones, 73","Five seasons, from 2008 to 2013."),
  q("Body","How many chromosomes are in a typical human cell?",2,150,1,"chromosomes",46,8,"Fruit fly, 8","They come in 23 pairs.")
 ],[ // 7
  q("Year","What year was the modern LEGO brick patented?",1900,2000,1,"year",1958,1935,"Parker Brothers sells Monopoly, 1935","Bricks from 1958 still click into new ones."),
  q("Places","How deep is Lake Baikal, the world's deepest lake, in meters?",200,4000,1,"m",1642,230,"Loch Ness, 230 m","It holds about a fifth of the world's unfrozen fresh water."),
  q("Sports","What's the most points one team has scored in an NBA game?",80,300,1,"points",186,100,"Wilt Chamberlain alone, 100","Detroit beat Denver 186 to 184 in 1983, after three overtimes."),
  q("World","How many member states does the United Nations have?",20,400,1,"states",193,55,"African Union, 55","South Sudan was the latest to join, in 2011."),
  q("Price tag","What did the US pay for the Louisiana Purchase, in millions of dollars?",1,100,1,"$M",15,7,"Alaska in 1867, about $7M","It roughly doubled the size of the country.")
 ],[ // 8
  q("Year","What year did Wikipedia launch?",1985,2020,1,"year",2001,1997,"Netflix founded, 1997","It went live on January 15, 2001."),
  q("Places","How tall is Angel Falls, in meters?",0,2000,1,"m",979,51,"Niagara Falls, 51 m","It's in Venezuela, and it's the world's tallest waterfall."),
  q("Sports","How wide is a full-size soccer goal, in feet?",5,60,1,"ft",24,10,"Height of a basketball hoop, 10 ft","It's 8 yards wide and 8 feet tall."),
  q("Games","How many small dots are in the original Pac-Man maze?",20,800,1,"dots",240,64,"Squares on a chessboard, 64","There are also four large power pellets."),
  q("Space","How many Earth days does Venus take to go around the Sun?",50,700,1,"days",225,365,"Earth, 365 days","It spins so slowly that one turn takes longer than its year.")
 ],[ // 9
  q("Year","What year was sliced bread first sold?",1850,1980,1,"year",1928,1886,"Coca-Cola invented, 1886","A bakery in Chillicothe, Missouri, got there first."),
  q("Price tag","What did the first Apple Macintosh cost in 1984?",500,10000,5,"$",2495,1298,"Apple II in 1977, $1,298","It came with 128K of memory."),
  q("Animals","How many months is an African elephant pregnant?",3,48,1,"months",22,9,"Humans, 9 months","It's the longest pregnancy of any mammal."),
  q("Internet","How many characters could a tweet have when Twitter launched?",20,500,1,"characters",140,34,"Supercalifragilisticexpialidocious, 34","It had to fit in one text message with room for a username."),
  q("Places","How tall is the Washington Monument, in feet?",100,2000,1,"ft",555,305,"Statue of Liberty with pedestal, 305 ft","It was the world's tallest structure until the Eiffel Tower.")
 ],[ // 10
  q("Year","What year did Alexander Graham Bell patent the telephone?",1800,1950,1,"year",1876,1865,"US Civil War ends, 1865","The patent was granted on March 7, 1876."),
  q("Movies","How many minutes long is Toy Story?",40,200,1,"min",81,181,"Avengers: Endgame, 181 min","It was the first full-length computer-animated feature."),
  q("Sports","How long is the bike leg of an Ironman triathlon, in miles?",10,300,1,"mi",112,26,"Marathon, 26 mi","It comes after a 2.4-mile swim and before a full marathon."),
  q("Places","How many rooms are in the White House?",20,500,1,"rooms",132,35,"White House bathrooms, 35","It also has 28 fireplaces and 8 staircases."),
  q("Science","At what temperature does gold melt, in °C?",200,4000,1,"°C",1064,327,"Lead, 327 °C","That's 1,948 °F.")
 ],[ // 11
  q("Year","What year did Concorde make its last flight?",1975,2020,1,"year",2003,1994,"Channel Tunnel opens, 1994","It could cross the Atlantic in about three and a half hours."),
  q("Sports","How long is an American football field with both end zones, in feet?",50,800,1,"ft",360,94,"NBA court, 94 ft","100 yards of field plus two 10-yard end zones."),
  q("Places","How many windows are in the Statue of Liberty's crown?",3,100,1,"windows",25,7,"Spikes on the crown, 7","They look out over New York Harbor."),
  q("Price tag","What did the Nintendo Wii cost at its US launch, to the nearest dollar?",50,1000,1,"$",250,400,"PlayStation 4, $400","It was $249.99, with Wii Sports included."),
  q("Science","How fast does sound travel at sea level on a mild day, in mph?",100,2000,1,"mph",767,575,"Cruising airliner, about 575 mph","It slows down in colder air.")
 ],[ // 12
  q("Year","What year did Instagram launch?",2000,2024,1,"year",2010,2004,"Facebook launches, 2004","Facebook bought it for $1 billion less than two years later."),
  q("History","How long was the Titanic, to the nearest foot?",200,2000,1,"ft",883,360,"Football field with end zones, 360 ft","882 feet and 9 inches."),
  q("Games","Any scrambled Rubik's Cube can be solved in how many moves or fewer?",5,100,1,"moves",20,54,"Stickers on the cube, 54","Computers proved it in 2010. It's called God's number."),
  q("Food","How many hot dogs did Joey Chestnut eat to win the 2021 Nathan's contest?",5,150,1,"hot dogs",76,50,"The winner in 2001, 50","That's in ten minutes, buns included."),
  q("Animals","How many bones are in a giraffe's neck?",1,50,1,"bones",7,33,"Whole human spine at birth, 33","The same number as you. Each one is just huge.")
 ],[ // 13
  q("Year","What year was the first Harry Potter book published?",1980,2015,1,"year",1997,1993,"Jurassic Park in theaters, 1993","The first print run was only 500 hardbacks."),
  q("Places","How tall is each face on Mount Rushmore, in feet?",10,200,1,"ft",60,18,"Tall giraffe, 18 ft","Each nose is about 20 feet long."),
  q("Sports","How far apart are the bases in Major League Baseball, in feet?",20,250,1,"ft",90,60,"Pitcher to home plate, about 60 ft","It's been 90 feet since the 1850s."),
  q("Games","How much cash does each player start with in classic Monopoly?",200,5000,10,"$",1500,400,"Price of Boardwalk, $400","You get another $200 each time you pass Go."),
  q("Space","Roughly how fast does the International Space Station travel, in mph?",1000,50000,100,"mph",17500,1350,"Concorde, about 1,350 mph","It laps the Earth about 16 times a day.")
 ],[ // 14
  q("Year","What year was the Rubik's Cube invented?",1930,2000,1,"year",1974,1959,"Barbie debuts, 1959","Ernő Rubik took about a month to solve his own puzzle."),
  q("Places","How tall are the letters in the Hollywood Sign, in feet?",5,150,1,"ft",45,10,"Basketball hoop, 10 ft","The first sign, from 1923, said HOLLYWOODLAND."),
  q("Sports","What's the maximum break in a normal frame of snooker?",50,400,1,"points",147,300,"Perfect game of bowling, 300","15 reds, 15 blacks, then all the colors."),
  q("Price tag","What did Leonardo's Salvator Mundi sell for in 2017, in millions of dollars?",10,1000,1,"$M",450,83,"Van Gogh's Dr. Gachet in 1990, about $83M","It's the most expensive painting ever sold at auction."),
  q("Space","How many Earth days does Mercury take to go around the Sun?",10,400,1,"days",88,225,"Venus, 225 days","It's the shortest year of any planet in the solar system.")
 ]
];
