// PUB NEWS CHALLENGE - Book Database
// Each book has 6 progressive clues: Genre, Published, Setting, Plot Hint, Character, Giveaway

// ── CLASSICS ────────────────────────────────────────────────────────────────
const CLASSICS = [
  {
    id: 1,
    title: "TO KILL A MOCKINGBIRD",
    author: "Harper Lee",
    year: 1960,
    clues: [
      { label: "Genre", text: "Southern Gothic / Coming-of-age Fiction" },
      { label: "Published", text: "First published in 1960" },
      { label: "Setting", text: "A small town in Alabama during the 1930s Great Depression era" },
      { label: "Plot Hint", text: "A lawyer in the Deep South defends a Black man who has been wrongly accused" },
      { label: "Character", text: "The story is told through the eyes of a young girl nicknamed Scout" },
      { label: "Giveaway", text: "The reclusive neighbor Boo Radley plays a pivotal role in the climax" }
    ]
  },
  {
    id: 2,
    title: "1984",
    author: "George Orwell",
    year: 1949,
    clues: [
      { label: "Genre", text: "Dystopian / Political Fiction" },
      { label: "Published", text: "Published in 1949" },
      { label: "Setting", text: "A totalitarian superstate called Oceania in a bleak future London" },
      { label: "Plot Hint", text: "A man secretly rebels against a government that controls all thought and truth" },
      { label: "Character", text: "The protagonist is a records editor named Winston who works at the Ministry of Truth" },
      { label: "Giveaway", text: "The omnipresent leader is known as Big Brother" }
    ]
  },
  {
    id: 3,
    title: "PRIDE AND PREJUDICE",
    author: "Jane Austen",
    year: 1813,
    clues: [
      { label: "Genre", text: "Romantic Fiction / Novel of Manners" },
      { label: "Published", text: "Published in 1813" },
      { label: "Setting", text: "Rural England among the landed gentry during the Regency era" },
      { label: "Plot Hint", text: "A witty young woman and a wealthy, seemingly arrogant gentleman clash before falling in love" },
      { label: "Character", text: "The protagonist is the second of five sisters in the Bennet family" },
      { label: "Giveaway", text: "It opens with the famous line about a single man in possession of a fortune needing a wife" }
    ]
  },
  {
    id: 4,
    title: "THE GREAT GATSBY",
    author: "F. Scott Fitzgerald",
    year: 1925,
    clues: [
      { label: "Genre", text: "Modernist / Tragedy" },
      { label: "Published", text: "Published in 1925" },
      { label: "Setting", text: "Long Island, New York during the lavish Jazz Age of the 1920s" },
      { label: "Plot Hint", text: "A mysterious millionaire throws extravagant parties in hopes of reuniting with a lost love" },
      { label: "Character", text: "The story is narrated by Nick Carraway, the host's neighbor" },
      { label: "Giveaway", text: "A green light at the end of a dock across the bay is a central symbol" }
    ]
  },
  {
    id: 5,
    title: "HARRY POTTER AND THE SORCERER'S STONE",
    author: "J.K. Rowling",
    year: 1997,
    clues: [
      { label: "Genre", text: "Fantasy / Young Adult" },
      { label: "Published", text: "First published in 1997" },
      { label: "Setting", text: "A hidden magical school somewhere in the Scottish Highlands" },
      { label: "Plot Hint", text: "An orphan discovers on his eleventh birthday that he is famous in a secret world" },
      { label: "Character", text: "The hero lives under the stairs at Number Four, Privet Drive" },
      { label: "Giveaway", text: "A three-headed dog named Fluffy guards a trapdoor in a forbidden corridor" }
    ]
  },
  {
    id: 6,
    title: "THE CATCHER IN THE RYE",
    author: "J.D. Salinger",
    year: 1951,
    clues: [
      { label: "Genre", text: "Coming-of-age / Literary Fiction" },
      { label: "Published", text: "Published in 1951" },
      { label: "Setting", text: "New York City over a few days in the late 1940s" },
      { label: "Plot Hint", text: "A teenager wanders the city after being expelled from his prep school" },
      { label: "Character", text: "The cynical sixteen-year-old narrator is named Holden" },
      { label: "Giveaway", text: "The title refers to the narrator's fantasy of saving children from falling off a cliff in a rye field" }
    ]
  },
  {
    id: 7,
    title: "THE LORD OF THE RINGS",
    author: "J.R.R. Tolkien",
    year: 1954,
    clues: [
      { label: "Genre", text: "High Fantasy / Epic" },
      { label: "Published", text: "Published in three volumes from 1954 to 1955" },
      { label: "Setting", text: "A sprawling fictional world called Middle-earth" },
      { label: "Plot Hint", text: "A small, unlikely hero must destroy a powerful artifact in the fires where it was made" },
      { label: "Character", text: "The ring-bearer is a hobbit from the Shire named Frodo" },
      { label: "Giveaway", text: "The inscription 'One Ring to rule them all' is written in a dark language" }
    ]
  },
  {
    id: 8,
    title: "MOBY-DICK",
    author: "Herman Melville",
    year: 1851,
    clues: [
      { label: "Genre", text: "Adventure / Allegory" },
      { label: "Published", text: "Published in 1851" },
      { label: "Setting", text: "The open seas aboard a whaling ship sailing from Nantucket" },
      { label: "Plot Hint", text: "A captain is consumed by a monomaniacal quest to hunt the creature that maimed him" },
      { label: "Character", text: "The narrator is a sailor named Ishmael" },
      { label: "Giveaway", text: "Captain Ahab lost his leg to the enormous white whale he obsessively pursues" }
    ]
  },
  {
    id: 9,
    title: "JANE EYRE",
    author: "Charlotte Bronte",
    year: 1847,
    clues: [
      { label: "Genre", text: "Gothic Romance / Bildungsroman" },
      { label: "Published", text: "Published in 1847" },
      { label: "Setting", text: "Various English estates, especially a grand manor called Thornfield Hall" },
      { label: "Plot Hint", text: "An orphaned governess falls in love with her brooding employer but discovers a terrible secret" },
      { label: "Character", text: "The protagonist is a plain but fiercely independent young woman who narrates her own story" },
      { label: "Giveaway", text: "A madwoman hidden in the attic is the secret that nearly destroys the romance" }
    ]
  },
  {
    id: 10,
    title: "THE HUNGER GAMES",
    author: "Suzanne Collins",
    year: 2008,
    clues: [
      { label: "Genre", text: "Dystopian / Young Adult" },
      { label: "Published", text: "Published in 2008" },
      { label: "Setting", text: "A post-apocalyptic nation called Panem, divided into twelve districts" },
      { label: "Plot Hint", text: "A teenager volunteers to take her sister's place in a televised fight to the death" },
      { label: "Character", text: "The heroine is a skilled archer from the poorest district" },
      { label: "Giveaway", text: "Katniss Everdeen becomes a symbol of rebellion known as the Mockingjay" }
    ]
  },
  {
    id: 11,
    title: "ONE HUNDRED YEARS OF SOLITUDE",
    author: "Gabriel Garcia Marquez",
    year: 1967,
    clues: [
      { label: "Genre", text: "Magical Realism / Literary Fiction" },
      { label: "Published", text: "Published in 1967" },
      { label: "Setting", text: "A fictional, isolated town in Colombia founded by the protagonist's family" },
      { label: "Plot Hint", text: "Seven generations of one family experience love, war, and supernatural events" },
      { label: "Character", text: "The founding patriarch is named Jose Arcadio Buendia" },
      { label: "Giveaway", text: "The town of Macondo is the setting for the entire multi-generational saga" }
    ]
  },
  {
    id: 12,
    title: "THE HOBBIT",
    author: "J.R.R. Tolkien",
    year: 1937,
    clues: [
      { label: "Genre", text: "Fantasy / Adventure" },
      { label: "Published", text: "Published in 1937" },
      { label: "Setting", text: "A pre-industrial fantasy world of dwarves, elves, and dragons" },
      { label: "Plot Hint", text: "A reluctant homebody is recruited by a wizard to help dwarves reclaim their homeland" },
      { label: "Character", text: "The hero is a small, comfort-loving creature named Bilbo from Bag End" },
      { label: "Giveaway", text: "A dragon named Smaug guards a stolen treasure inside the Lonely Mountain" }
    ]
  },
  {
    id: 13,
    title: "BRAVE NEW WORLD",
    author: "Aldous Huxley",
    year: 1932,
    clues: [
      { label: "Genre", text: "Dystopian / Science Fiction" },
      { label: "Published", text: "Published in 1932" },
      { label: "Setting", text: "A futuristic World State where humans are biologically engineered and socially conditioned" },
      { label: "Plot Hint", text: "Citizens are kept docile through pleasure and a drug called soma, until an outsider disrupts the order" },
      { label: "Character", text: "A man raised outside civilization, known as 'the Savage,' enters this engineered society" },
      { label: "Giveaway", text: "The title is taken from a line in Shakespeare's The Tempest" }
    ]
  },
  {
    id: 14,
    title: "THE DA VINCI CODE",
    author: "Dan Brown",
    year: 2003,
    clues: [
      { label: "Genre", text: "Mystery / Thriller" },
      { label: "Published", text: "Published in 2003" },
      { label: "Setting", text: "Paris and London, centered around famous museums and churches" },
      { label: "Plot Hint", text: "A symbologist and a cryptographer follow clues hidden in famous artworks to uncover a religious secret" },
      { label: "Character", text: "The Harvard professor protagonist is named Robert Langdon" },
      { label: "Giveaway", text: "A murder at the Louvre and secrets hidden in Leonardo's paintings drive the plot" }
    ]
  },
  {
    id: 15,
    title: "FRANKENSTEIN",
    author: "Mary Shelley",
    year: 1818,
    clues: [
      { label: "Genre", text: "Gothic / Science Fiction" },
      { label: "Published", text: "Published in 1818" },
      { label: "Setting", text: "Europe, from the Swiss Alps to the Arctic" },
      { label: "Plot Hint", text: "A scientist creates life from dead matter but is horrified by what he has made" },
      { label: "Character", text: "The creator shares his surname with the novel's title — he is not the monster" },
      { label: "Giveaway", text: "Written by Mary Shelley when she was only 18, it is often called the first science fiction novel" }
    ]
  },
  {
    id: 16,
    title: "GREAT EXPECTATIONS",
    author: "Charles Dickens",
    year: 1861,
    clues: [
      { label: "Genre", text: "Bildungsroman / Social Criticism" },
      { label: "Published", text: "Published in 1861 as a serial novel" },
      { label: "Setting", text: "Kent marshes and London during the Victorian era" },
      { label: "Plot Hint", text: "An orphan boy receives a mysterious fortune from an unknown benefactor and rises in social class" },
      { label: "Character", text: "The protagonist, Pip, is raised by his harsh sister and her gentle blacksmith husband Joe" },
      { label: "Giveaway", text: "The eccentric Miss Havisham, jilted at the altar, still wears her wedding dress decades later" }
    ]
  },
  {
    id: 17,
    title: "WUTHERING HEIGHTS",
    author: "Emily Bronte",
    year: 1847,
    clues: [
      { label: "Genre", text: "Gothic Romance / Tragedy" },
      { label: "Published", text: "Published in 1847 under the pen name Ellis Bell" },
      { label: "Setting", text: "The wild Yorkshire moors of Northern England" },
      { label: "Plot Hint", text: "A passionate, destructive love between two people spans generations and brings ruin to two families" },
      { label: "Character", text: "The dark, brooding antihero is an orphan named Heathcliff" },
      { label: "Giveaway", text: "Catherine famously declares that she and Heathcliff are the same person" }
    ]
  },
  {
    id: 18,
    title: "THE ODYSSEY",
    author: "Homer",
    year: -800,
    clues: [
      { label: "Genre", text: "Epic Poetry / Mythology" },
      { label: "Published", text: "Composed around the 8th century BC" },
      { label: "Setting", text: "The Mediterranean Sea and various mythical islands" },
      { label: "Plot Hint", text: "A hero's ten-year journey home from war is filled with monsters, gods, and temptations" },
      { label: "Character", text: "The protagonist is a clever Greek king trying to return to his wife Penelope" },
      { label: "Giveaway", text: "Odysseus must outsmart the Cyclops, resist the Sirens, and reclaim his throne in Ithaca" }
    ]
  },
  {
    id: 19,
    title: "CRIME AND PUNISHMENT",
    author: "Fyodor Dostoevsky",
    year: 1866,
    clues: [
      { label: "Genre", text: "Psychological Fiction / Philosophical Novel" },
      { label: "Published", text: "Published in 1866" },
      { label: "Setting", text: "The slums of St. Petersburg, Russia in the 1860s" },
      { label: "Plot Hint", text: "A destitute student commits murder believing he is above moral law, then is consumed by guilt" },
      { label: "Character", text: "The tormented protagonist is a former student named Raskolnikov" },
      { label: "Giveaway", text: "He murders a pawnbroker with an axe and is ultimately redeemed through the love of Sonya" }
    ]
  },
  {
    id: 20,
    title: "THE PICTURE OF DORIAN GRAY",
    author: "Oscar Wilde",
    year: 1890,
    clues: [
      { label: "Genre", text: "Gothic / Philosophical Fiction" },
      { label: "Published", text: "Published in 1890" },
      { label: "Setting", text: "Victorian-era London high society" },
      { label: "Plot Hint", text: "A handsome young man remains youthful while a hidden artwork ages and decays in his place" },
      { label: "Character", text: "The hedonistic influence of Lord Henry Wotton corrupts the young protagonist" },
      { label: "Giveaway", text: "A portrait locked in the attic bears all the scars of its subject's sins" }
    ]
  },
  {
    id: 21,
    title: "DRACULA",
    author: "Bram Stoker",
    year: 1897,
    clues: [
      { label: "Genre", text: "Gothic Horror / Epistolary Novel" },
      { label: "Published", text: "Published in 1897" },
      { label: "Setting", text: "Transylvania and Victorian England" },
      { label: "Plot Hint", text: "A young solicitor visits a mysterious count's castle and unleashes a supernatural terror on England" },
      { label: "Character", text: "Jonathan Harker and Professor Van Helsing lead the fight against the undead" },
      { label: "Giveaway", text: "The vampire Count lives in a castle in the Carpathian Mountains of Romania" }
    ]
  },
  {
    id: 22,
    title: "A TALE OF TWO CITIES",
    author: "Charles Dickens",
    year: 1859,
    clues: [
      { label: "Genre", text: "Historical Fiction / Social Novel" },
      { label: "Published", text: "Published in 1859" },
      { label: "Setting", text: "London and Paris before and during the French Revolution" },
      { label: "Plot Hint", text: "Two men who look remarkably alike are connected through their love for the same woman amid political upheaval" },
      { label: "Character", text: "Sydney Carton, a dissolute lawyer, makes the ultimate sacrifice at the novel's climax" },
      { label: "Giveaway", text: "It opens with 'It was the best of times, it was the worst of times'" }
    ]
  },
  {
    id: 23,
    title: "THE ALCHEMIST",
    author: "Paulo Coelho",
    year: 1988,
    clues: [
      { label: "Genre", text: "Fable / Philosophical Fiction" },
      { label: "Published", text: "Published in 1988" },
      { label: "Setting", text: "Andalusia, Spain to the Egyptian pyramids" },
      { label: "Plot Hint", text: "A shepherd boy embarks on a journey to find a treasure he dreamed about near the pyramids" },
      { label: "Character", text: "The young Andalusian shepherd is named Santiago" },
      { label: "Giveaway", text: "The novel's central theme is pursuing one's 'Personal Legend' or destiny" }
    ]
  },
  {
    id: 24,
    title: "THE HANDMAID'S TALE",
    author: "Margaret Atwood",
    year: 1985,
    clues: [
      { label: "Genre", text: "Dystopian / Speculative Fiction" },
      { label: "Published", text: "Published in 1985" },
      { label: "Setting", text: "The Republic of Gilead, a theocratic regime in what was once the United States" },
      { label: "Plot Hint", text: "In a society where women are stripped of all rights, some are forced to bear children for the ruling class" },
      { label: "Character", text: "The narrator is known only by her patronymic, Offred" },
      { label: "Giveaway", text: "The red cloaks and white winged bonnets are the iconic uniform of the oppressed women" }
    ]
  },
  {
    id: 25,
    title: "GONE WITH THE WIND",
    author: "Margaret Mitchell",
    year: 1936,
    clues: [
      { label: "Genre", text: "Historical Romance / Epic" },
      { label: "Published", text: "Published in 1936" },
      { label: "Setting", text: "A Georgia plantation and Atlanta during the American Civil War and Reconstruction" },
      { label: "Plot Hint", text: "A headstrong Southern belle fights to survive the destruction of her way of life and chases an unrequited love" },
      { label: "Character", text: "The fiery heroine is Scarlett O'Hara; the dashing rogue is Rhett Butler" },
      { label: "Giveaway", text: "Rhett's famous parting line: 'Frankly, my dear, I don't give a damn'" }
    ]
  },
  {
    id: 26,
    title: "CATCH-22",
    author: "Joseph Heller",
    year: 1961,
    clues: [
      { label: "Genre", text: "Satirical / Anti-war Fiction" },
      { label: "Published", text: "Published in 1961" },
      { label: "Setting", text: "A U.S. Army Air Corps base on a small Italian island during World War II" },
      { label: "Plot Hint", text: "A bombardier tries to be declared insane to avoid flying more combat missions, but the rules make it impossible" },
      { label: "Character", text: "Captain Yossarian is desperately trying to stay alive amid absurd military bureaucracy" },
      { label: "Giveaway", text: "The title has become a common English phrase meaning a no-win paradoxical situation" }
    ]
  },
  {
    id: 27,
    title: "SLAUGHTERHOUSE-FIVE",
    author: "Kurt Vonnegut",
    year: 1969,
    clues: [
      { label: "Genre", text: "Science Fiction / Anti-war Satire" },
      { label: "Published", text: "Published in 1969" },
      { label: "Setting", text: "World War II Germany and the planet Tralfamadore" },
      { label: "Plot Hint", text: "A soldier becomes 'unstuck in time' and experiences moments of his life out of order" },
      { label: "Character", text: "Billy Pilgrim is an optometrist and former POW who claims to have been abducted by aliens" },
      { label: "Giveaway", text: "The refrain 'So it goes' appears after every mention of death in the novel" }
    ]
  },
  {
    id: 28,
    title: "ANIMAL FARM",
    author: "George Orwell",
    year: 1945,
    clues: [
      { label: "Genre", text: "Political Satire / Allegory" },
      { label: "Published", text: "Published in 1945" },
      { label: "Setting", text: "A farm in England where the animals stage a revolution" },
      { label: "Plot Hint", text: "Animals overthrow their human owner to create an equal society, but the pigs gradually become tyrants" },
      { label: "Character", text: "Napoleon the pig seizes power and drives out his rival Snowball" },
      { label: "Giveaway", text: "The commandment 'All animals are equal, but some animals are more equal than others'" }
    ]
  },
  {
    id: 29,
    title: "THE LION, THE WITCH AND THE WARDROBE",
    author: "C.S. Lewis",
    year: 1950,
    clues: [
      { label: "Genre", text: "Fantasy / Children's Literature" },
      { label: "Published", text: "Published in 1950" },
      { label: "Setting", text: "A magical land trapped in eternal winter, accessed through a piece of furniture" },
      { label: "Plot Hint", text: "Four siblings discover a hidden world ruled by an evil queen and join forces with a noble beast" },
      { label: "Character", text: "The great lion Aslan sacrifices himself on the Stone Table to save a traitor" },
      { label: "Giveaway", text: "Lucy Pevensie first enters Narnia through the back of a wardrobe and meets a faun named Mr. Tumnus" }
    ]
  },
  {
    id: 30,
    title: "DUNE",
    author: "Frank Herbert",
    year: 1965,
    clues: [
      { label: "Genre", text: "Science Fiction / Epic" },
      { label: "Published", text: "Published in 1965" },
      { label: "Setting", text: "The desert planet Arrakis, the only source of the most valuable substance in the universe" },
      { label: "Plot Hint", text: "A young nobleman is thrust into a desert world where he becomes a messianic leader" },
      { label: "Character", text: "Paul Atreides fulfills a prophecy and becomes known as Muad'Dib among the Fremen" },
      { label: "Giveaway", text: "The spice melange extends life, expands consciousness, and makes interstellar travel possible" }
    ]
  },
  {
    id: 31,
    title: "THE COUNT OF MONTE CRISTO",
    author: "Alexandre Dumas",
    year: 1844,
    clues: [
      { label: "Genre", text: "Adventure / Historical Fiction" },
      { label: "Published", text: "Published in 1844" },
      { label: "Setting", text: "France and the Mediterranean, spanning from the Napoleonic era to the 1830s" },
      { label: "Plot Hint", text: "A man is wrongly imprisoned for 14 years, escapes, finds a vast treasure, and systematically destroys those who betrayed him" },
      { label: "Character", text: "Edmond Dantes transforms himself into a wealthy, mysterious nobleman to exact revenge" },
      { label: "Giveaway", text: "The hidden treasure is found on the island of Monte Cristo after a fellow prisoner reveals its location" }
    ]
  },
  {
    id: 32,
    title: "LITTLE WOMEN",
    author: "Louisa May Alcott",
    year: 1868,
    clues: [
      { label: "Genre", text: "Domestic Fiction / Coming-of-age" },
      { label: "Published", text: "Published in 1868" },
      { label: "Setting", text: "Concord, Massachusetts during and after the American Civil War" },
      { label: "Plot Hint", text: "Four sisters grow up together, navigating poverty, ambition, love, and loss while their father is away at war" },
      { label: "Character", text: "The tomboyish, aspiring writer Jo is the central sister among Meg, Beth, and Amy" },
      { label: "Giveaway", text: "The March sisters and their mother Marmee are the heart of this beloved family story" }
    ]
  },
  {
    id: 33,
    title: "THE ROAD",
    author: "Cormac McCarthy",
    year: 2006,
    clues: [
      { label: "Genre", text: "Post-apocalyptic / Literary Fiction" },
      { label: "Published", text: "Published in 2006" },
      { label: "Setting", text: "A devastated, ash-covered American landscape after an unspecified catastrophe" },
      { label: "Plot Hint", text: "A father and his young son push a shopping cart south through a dead world, trying to survive" },
      { label: "Character", text: "The two unnamed protagonists are referred to only as 'the man' and 'the boy'" },
      { label: "Giveaway", text: "They repeatedly ask each other: 'Are we the good guys?' and affirm they are 'carrying the fire'" }
    ]
  },
  {
    id: 34,
    title: "BELOVED",
    author: "Toni Morrison",
    year: 1987,
    clues: [
      { label: "Genre", text: "Gothic / Historical Fiction" },
      { label: "Published", text: "Published in 1987" },
      { label: "Setting", text: "Post-Civil War Ohio, haunted by the memories of slavery" },
      { label: "Plot Hint", text: "A formerly enslaved woman is haunted by the ghost of the child she killed to save from slavery" },
      { label: "Character", text: "Sethe lives at 124 Bluestone Road with her daughter Denver" },
      { label: "Giveaway", text: "A mysterious young woman appears calling herself by the single word engraved on a tombstone" }
    ]
  },
  {
    id: 35,
    title: "THE KITE RUNNER",
    author: "Khaled Hosseini",
    year: 2003,
    clues: [
      { label: "Genre", text: "Historical Fiction / Drama" },
      { label: "Published", text: "Published in 2003" },
      { label: "Setting", text: "Kabul, Afghanistan in the 1970s and later the United States" },
      { label: "Plot Hint", text: "A man returns to Taliban-ruled Afghanistan to rescue the son of his childhood friend and atone for a past betrayal" },
      { label: "Character", text: "Amir and his servant Hassan are inseparable as boys until a traumatic event tears them apart" },
      { label: "Giveaway", text: "The winter kite-fighting tournament in Kabul is central to both the story's joy and its tragedy" }
    ]
  },
  {
    id: 36,
    title: "LIFE OF PI",
    author: "Yann Martel",
    year: 2001,
    clues: [
      { label: "Genre", text: "Adventure / Philosophical Fiction" },
      { label: "Published", text: "Published in 2001" },
      { label: "Setting", text: "A lifeboat adrift on the Pacific Ocean" },
      { label: "Plot Hint", text: "A boy survives a shipwreck and is stranded at sea for 227 days with a dangerous companion" },
      { label: "Character", text: "The protagonist is Piscine Molitor Patel, named after a French swimming pool" },
      { label: "Giveaway", text: "The boy shares his lifeboat with a Bengal tiger named Richard Parker" }
    ]
  },
  {
    id: 37,
    title: "THE FAULT IN OUR STARS",
    author: "John Green",
    year: 2012,
    clues: [
      { label: "Genre", text: "Young Adult / Romance" },
      { label: "Published", text: "Published in 2012" },
      { label: "Setting", text: "Indianapolis and Amsterdam" },
      { label: "Plot Hint", text: "Two teenagers meet in a cancer support group and fall in love while grappling with their mortality" },
      { label: "Character", text: "Hazel Grace Lancaster carries an oxygen tank and loves a novel called 'An Imperial Affliction'" },
      { label: "Giveaway", text: "Augustus Waters uses a metaphor of putting a cigarette in his mouth but never lighting it" }
    ]
  },
  {
    id: 38,
    title: "THE GIRL WITH THE DRAGON TATTOO",
    author: "Stieg Larsson",
    year: 2005,
    clues: [
      { label: "Genre", text: "Crime Thriller / Mystery" },
      { label: "Published", text: "Published in 2005" },
      { label: "Setting", text: "Sweden, primarily Stockholm and a remote island" },
      { label: "Plot Hint", text: "A journalist and a hacker investigate a decades-old disappearance from a wealthy industrial family" },
      { label: "Character", text: "Lisbeth Salander is a brilliant but troubled computer hacker with a photographic memory" },
      { label: "Giveaway", text: "The Vanger family's dark secrets on Hedeby Island drive the central mystery" }
    ]
  },
  {
    id: 39,
    title: "THE SHINING",
    author: "Stephen King",
    year: 1977,
    clues: [
      { label: "Genre", text: "Horror / Psychological Thriller" },
      { label: "Published", text: "Published in 1977" },
      { label: "Setting", text: "An isolated, haunted hotel in the Colorado Rockies during winter" },
      { label: "Plot Hint", text: "A family becomes winter caretakers of a remote hotel, where the father descends into supernatural madness" },
      { label: "Character", text: "Young Danny Torrance has a psychic ability that the hotel's cook recognizes" },
      { label: "Giveaway", text: "The Overlook Hotel's ghostly Room 237 and the phrase 'REDRUM' are iconic elements" }
    ]
  },
  {
    id: 40,
    title: "TREASURE ISLAND",
    author: "Robert Louis Stevenson",
    year: 1883,
    clues: [
      { label: "Genre", text: "Adventure / Children's Literature" },
      { label: "Published", text: "Published in 1883" },
      { label: "Setting", text: "An inn on the English coast and a remote tropical island" },
      { label: "Plot Hint", text: "A young boy discovers a pirate's map and sets sail to find buried gold, only to face mutiny aboard ship" },
      { label: "Character", text: "The charming, one-legged ship's cook Long John Silver leads the pirates" },
      { label: "Giveaway", text: "Jim Hawkins finds Captain Flint's treasure map in a dead sailor's sea chest" }
    ]
  },
  {
    id: 41,
    title: "THE CALL OF THE WILD",
    author: "Jack London",
    year: 1903,
    clues: [
      { label: "Genre", text: "Adventure / Nature Fiction" },
      { label: "Published", text: "Published in 1903" },
      { label: "Setting", text: "The Yukon Territory during the Klondike Gold Rush" },
      { label: "Plot Hint", text: "A domesticated dog is stolen and sold into service as a sled dog, gradually reverting to his primal instincts" },
      { label: "Character", text: "Buck is a large, powerful St. Bernard-Scotch Collie mix from a California estate" },
      { label: "Giveaway", text: "Buck eventually answers the call of the wilderness and joins a wolf pack" }
    ]
  },
  {
    id: 42,
    title: "A CLOCKWORK ORANGE",
    author: "Anthony Burgess",
    year: 1962,
    clues: [
      { label: "Genre", text: "Dystopian / Satirical Fiction" },
      { label: "Published", text: "Published in 1962" },
      { label: "Setting", text: "A near-future Britain plagued by extreme youth violence" },
      { label: "Plot Hint", text: "A teenage gang leader undergoes an experimental conditioning treatment that removes his ability to choose evil" },
      { label: "Character", text: "The narrator Alex and his 'droogs' speak a slang called Nadsat" },
      { label: "Giveaway", text: "The Ludovico Technique is used to make Alex physically ill at the thought of violence" }
    ]
  },
  {
    id: 43,
    title: "THE COLOR PURPLE",
    author: "Alice Walker",
    year: 1982,
    clues: [
      { label: "Genre", text: "Epistolary Novel / Literary Fiction" },
      { label: "Published", text: "Published in 1982" },
      { label: "Setting", text: "Rural Georgia in the early 20th century" },
      { label: "Plot Hint", text: "A woman endures decades of abuse and oppression, finding her voice through letters to God and her sister" },
      { label: "Character", text: "Celie's life is transformed by the arrival of her husband's lover, the singer Shug Avery" },
      { label: "Giveaway", text: "Shug tells Celie that God is angered when you walk past a certain flower and don't notice it" }
    ]
  },
  {
    id: 44,
    title: "THE BELL JAR",
    author: "Sylvia Plath",
    year: 1963,
    clues: [
      { label: "Genre", text: "Semi-autobiographical / Literary Fiction" },
      { label: "Published", text: "Published in 1963 under the pseudonym Victoria Lucas" },
      { label: "Setting", text: "New York City and suburban Massachusetts in the 1950s" },
      { label: "Plot Hint", text: "A gifted young woman wins a magazine internship in New York but spirals into a severe mental breakdown" },
      { label: "Character", text: "Esther Greenwood struggles with depression and societal expectations for women" },
      { label: "Giveaway", text: "The title metaphor describes suffocating under an invisible glass enclosure of mental illness" }
    ]
  },
  {
    id: 45,
    title: "ROMEO AND JULIET",
    author: "William Shakespeare",
    year: 1597,
    clues: [
      { label: "Genre", text: "Tragedy / Drama" },
      { label: "Published", text: "Written around 1595, first published in 1597" },
      { label: "Setting", text: "The Italian city of Verona" },
      { label: "Plot Hint", text: "Two young lovers from feuding families marry in secret, with devastating consequences" },
      { label: "Character", text: "The nurse and Friar Lawrence serve as secret allies to the doomed couple" },
      { label: "Giveaway", text: "The balcony scene and the line about a rose by any other name are iconic moments" }
    ]
  },
  {
    id: 46,
    title: "THE OLD MAN AND THE SEA",
    author: "Ernest Hemingway",
    year: 1952,
    clues: [
      { label: "Genre", text: "Literary Fiction / Novella" },
      { label: "Published", text: "Published in 1952" },
      { label: "Setting", text: "The Gulf Stream waters off the coast of Cuba" },
      { label: "Plot Hint", text: "An aging fisherman who has gone 84 days without a catch hooks the greatest fish of his life" },
      { label: "Character", text: "Santiago is aided by a young boy named Manolin who believes in him" },
      { label: "Giveaway", text: "He battles a giant marlin for three days, only to have sharks destroy his prize on the journey home" }
    ]
  },
  {
    id: 47,
    title: "DON QUIXOTE",
    author: "Miguel de Cervantes",
    year: 1605,
    clues: [
      { label: "Genre", text: "Satire / Adventure" },
      { label: "Published", text: "Published in two parts, 1605 and 1615" },
      { label: "Setting", text: "The plains of La Mancha and across Spain" },
      { label: "Plot Hint", text: "A man driven mad by reading too many chivalric romances sets out as a self-proclaimed knight-errant" },
      { label: "Character", text: "The delusional knight is accompanied by his loyal, practical squire Sancho Panza" },
      { label: "Giveaway", text: "He famously charges at windmills, believing them to be giants" }
    ]
  },
  {
    id: 48,
    title: "FAHRENHEIT 451",
    author: "Ray Bradbury",
    year: 1953,
    clues: [
      { label: "Genre", text: "Dystopian / Science Fiction" },
      { label: "Published", text: "Published in 1953" },
      { label: "Setting", text: "A future American society where intellectual thought is suppressed" },
      { label: "Plot Hint", text: "A fireman whose job is to burn books begins to question his role after meeting an unusual young neighbor" },
      { label: "Character", text: "Guy Montag starts hiding books after his encounter with the free-spirited Clarisse" },
      { label: "Giveaway", text: "The title refers to the temperature at which paper supposedly ignites" }
    ]
  },
  {
    id: 49,
    title: "INVISIBLE MAN",
    author: "Ralph Ellison",
    year: 1952,
    clues: [
      { label: "Genre", text: "Literary Fiction / Social Commentary" },
      { label: "Published", text: "Published in 1952" },
      { label: "Setting", text: "The American South and Harlem, New York" },
      { label: "Plot Hint", text: "A Black man recounts his journey through a society that refuses to see him as a full human being" },
      { label: "Character", text: "The unnamed narrator moves from a Southern college to New York, joining and then leaving a political brotherhood" },
      { label: "Giveaway", text: "The novel opens with the declaration that the narrator is invisible — not literally, but because people refuse to see him" }
    ]
  },
  {
    id: 50,
    title: "CHARLOTTE'S WEB",
    author: "E.B. White",
    year: 1952,
    clues: [
      { label: "Genre", text: "Children's Literature / Fantasy" },
      { label: "Published", text: "Published in 1952" },
      { label: "Setting", text: "A barn on the Zuckerman farm" },
      { label: "Plot Hint", text: "A clever barn spider saves her pig friend from being slaughtered by weaving words into her web" },
      { label: "Character", text: "The runt pig Wilbur is saved first by a girl named Fern, then by a very literate spider" },
      { label: "Giveaway", text: "The words 'SOME PIG' and 'TERRIFIC' appear in the spider's web above the pig's pen" }
    ]
  },
  {
    id: 51,
    title: "THE SECRET GARDEN",
    author: "Frances Hodgson Burnett",
    year: 1911,
    clues: [
      { label: "Genre", text: "Children's Literature / Drama" },
      { label: "Published", text: "Published in 1911" },
      { label: "Setting", text: "A large, gloomy estate on the Yorkshire moors in England" },
      { label: "Plot Hint", text: "A spoiled, orphaned girl discovers a hidden, neglected walled garden and brings it back to life" },
      { label: "Character", text: "Mary Lennox befriends a local boy named Dickon and her sickly cousin Colin" },
      { label: "Giveaway", text: "A robin shows Mary the buried key to the locked garden door hidden behind ivy" }
    ]
  },
  {
    id: 52,
    title: "ENDER'S GAME",
    author: "Orson Scott Card",
    year: 1985,
    clues: [
      { label: "Genre", text: "Military Science Fiction" },
      { label: "Published", text: "Published in 1985" },
      { label: "Setting", text: "A space-based military academy called Battle School" },
      { label: "Plot Hint", text: "A child genius is recruited to train for an interstellar war against an alien species" },
      { label: "Character", text: "Andrew 'Ender' Wiggin is a Third — a rare third child in a population-controlled world" },
      { label: "Giveaway", text: "The final 'simulation' Ender commands turns out to be the real battle against the Buggers" }
    ]
  }
];

// ── RECENT NYT BESTSELLERS ──────────────────────────────────────────────────
// NYT Top 3 Bestsellers from approximately 2023-2025
// Update periodically to keep fresh
const RECENT_BESTSELLERS = [
  {
    id: 'r1',
    title: "THE WOMEN",
    author: "Kristin Hannah",
    year: 2024,
    clues: [
      { label: "Genre", text: "Historical Fiction / War Drama" },
      { label: "Published", text: "Published in 2024" },
      { label: "Setting", text: "California and the front lines of Vietnam during the late 1960s and 70s" },
      { label: "Plot Hint", text: "A young woman follows her brother into service as a military nurse and returns to an unwelcoming America" },
      { label: "Character", text: "Frances 'Frankie' McGrath defies her family's expectations to serve in Vietnam" },
      { label: "Giveaway", text: "The novel recounts the forgotten story of female Vietnam veterans and their long fight for recognition" }
    ]
  },
  {
    id: 'r2',
    title: "INTERMEZZO",
    author: "Sally Rooney",
    year: 2024,
    clues: [
      { label: "Genre", text: "Literary Fiction / Contemporary Romance" },
      { label: "Published", text: "Published in 2024" },
      { label: "Setting", text: "Dublin, Ireland in the present day" },
      { label: "Plot Hint", text: "Two grieving brothers process their father's death through very different romantic relationships" },
      { label: "Character", text: "Peter is a successful lawyer while his younger brother Ivan is a competitive chess prodigy" },
      { label: "Giveaway", text: "The title refers to a musical interlude, and chess tournaments frame the rhythm of the novel" }
    ]
  },
  {
    id: 'r3',
    title: "JAMES",
    author: "Percival Everett",
    year: 2024,
    clues: [
      { label: "Genre", text: "Literary Fiction / Historical Novel" },
      { label: "Published", text: "Published in 2024" },
      { label: "Setting", text: "The antebellum American South along the Mississippi River" },
      { label: "Plot Hint", text: "A retelling of Adventures of Huckleberry Finn told entirely from the perspective of the enslaved man" },
      { label: "Character", text: "Jim, the enslaved man from Twain's classic, narrates his own story of freedom and identity" },
      { label: "Giveaway", text: "Winner of the Pulitzer Prize, it reimagines Twain's American masterpiece from the perspective of the man Huck calls Jim" }
    ]
  },
  {
    id: 'r4',
    title: "ALL FOURS",
    author: "Miranda July",
    year: 2024,
    clues: [
      { label: "Genre", text: "Literary Fiction / Contemporary Novel" },
      { label: "Published", text: "Published in 2024" },
      { label: "Setting", text: "Los Angeles and a motel room in suburban California" },
      { label: "Plot Hint", text: "A middle-aged woman embarks on a cross-country road trip but stops after thirty miles, upending her entire life" },
      { label: "Character", text: "The unnamed narrator is a filmmaker in her forties questioning everything about desire and identity" },
      { label: "Giveaway", text: "A motel stay that turns into an obsessive decorating project becomes a meditation on midlife transformation" }
    ]
  },
  {
    id: 'r5',
    title: "THE LIFE IMPOSSIBLE",
    author: "Matt Haig",
    year: 2024,
    clues: [
      { label: "Genre", text: "Fantasy / Magical Realism" },
      { label: "Published", text: "Published in 2024" },
      { label: "Setting", text: "A mysterious Mediterranean island with supernatural properties" },
      { label: "Plot Hint", text: "A retired schoolteacher inherits a property on a Spanish island and discovers strange and wonderful phenomena" },
      { label: "Character", text: "Grace Winters travels to Ibiza to settle a friend's estate and finds herself profoundly transformed" },
      { label: "Giveaway", text: "The island holds a luminous secret connected to grief, wonder, and the possibility of renewal" }
    ]
  },
  {
    id: 'r6',
    title: "FUNNY STORY",
    author: "Emily Henry",
    year: 2024,
    clues: [
      { label: "Genre", text: "Romantic Comedy / Contemporary Fiction" },
      { label: "Published", text: "Published in 2024" },
      { label: "Setting", text: "A lakeside tourist town in Michigan during summer" },
      { label: "Plot Hint", text: "Two people dumped by their respective partners — who are now dating each other — become accidental roommates" },
      { label: "Character", text: "Daphne and Miles bond over shared heartbreak in a small town neither of them expected to stay in" },
      { label: "Giveaway", text: "A summer of fake-dating shenanigans between two jilted exes becomes all too real" }
    ]
  },
  {
    id: 'r7',
    title: "FOURTH WING",
    author: "Rebecca Yarros",
    year: 2023,
    clues: [
      { label: "Genre", text: "Fantasy Romance / New Adult" },
      { label: "Published", text: "Published in 2023" },
      { label: "Setting", text: "Basgiath War College, a brutal military academy for dragon riders in a fantasy world" },
      { label: "Plot Hint", text: "A physically fragile young woman is forced to attend a war college where the price of failure is death" },
      { label: "Character", text: "Violet Sorrengail is the commandant's daughter, surrounded by enemies but drawn to a dangerous rider named Xaden" },
      { label: "Giveaway", text: "The bond between a rider and their dragon determines survival in this fantasy world at war" }
    ]
  },
  {
    id: 'r8',
    title: "IRON FLAME",
    author: "Rebecca Yarros",
    year: 2023,
    clues: [
      { label: "Genre", text: "Fantasy Romance / New Adult" },
      { label: "Published", text: "Published in 2023" },
      { label: "Setting", text: "Basgiath War College and the wider war-torn world of the Empyrean series" },
      { label: "Plot Hint", text: "The second book follows Violet as she uncovers devastating truths about her world and must choose sides" },
      { label: "Character", text: "Violet and Xaden navigate betrayal, war, and a world-altering secret that changes everything" },
      { label: "Giveaway", text: "The sequel to Fourth Wing, it broke pre-order records when it was released" }
    ]
  },
  {
    id: 'r9',
    title: "HAPPY PLACE",
    author: "Emily Henry",
    year: 2023,
    clues: [
      { label: "Genre", text: "Romantic Comedy / Contemporary Fiction" },
      { label: "Published", text: "Published in 2023" },
      { label: "Setting", text: "A beloved summer cottage in Maine where old friends reunite each year" },
      { label: "Plot Hint", text: "A secretly broken-up couple must pretend to still be together for one last vacation with their closest friends" },
      { label: "Character", text: "Harriet and Wyn have kept their split a secret for months and must now share a bedroom at the cottage" },
      { label: "Giveaway", text: "A week of forced proximity and shared memories rekindles what these two thought was over" }
    ]
  },
  {
    id: 'r10',
    title: "HELLO BEAUTIFUL",
    author: "Ann Napolitano",
    year: 2023,
    clues: [
      { label: "Genre", text: "Literary Fiction / Family Saga" },
      { label: "Published", text: "Published in 2023" },
      { label: "Setting", text: "Chicago across the span of the twentieth century" },
      { label: "Plot Hint", text: "A multigenerational story of secrets, abandonment, and the bonds of love across four generations of one family" },
      { label: "Character", text: "The saga begins with William Waters, an orphan who marries into the complex Padavano family" },
      { label: "Giveaway", text: "Inspired by Little Women, this novel won the 2023 Pulitzer Prize for Fiction" }
    ]
  },
  {
    id: 'r11',
    title: "THE WAITING",
    author: "Michael Connelly",
    year: 2024,
    clues: [
      { label: "Genre", text: "Crime Thriller / Detective Fiction" },
      { label: "Published", text: "Published in 2024" },
      { label: "Setting", text: "Los Angeles, within the LAPD's detective units" },
      { label: "Plot Hint", text: "A legendary detective's daughter joins the force and takes on her first major case while her father watches from the sidelines" },
      { label: "Character", text: "Maddie Bosch pursues a serial predator while Harry monitors her progress unofficially" },
      { label: "Giveaway", text: "The latest entry in Connelly's beloved Los Angeles crime universe bridges the Bosch and Ballard worlds" }
    ]
  },
  {
    id: 'r12',
    title: "ERUPTION",
    author: "Michael Crichton and James Patterson",
    year: 2024,
    clues: [
      { label: "Genre", text: "Thriller / Science Fiction" },
      { label: "Published", text: "Published in 2024" },
      { label: "Setting", text: "The Hawaiian island of Maui during a catastrophic volcanic event" },
      { label: "Plot Hint", text: "A massive volcanic eruption threatens nuclear disaster when military secrets hidden within the mountain are exposed" },
      { label: "Character", text: "A geologist and a military officer race to prevent a catastrophe that could affect millions of lives" },
      { label: "Giveaway", text: "Completed posthumously from Michael Crichton's notes and outline by James Patterson" }
    ]
  },
  {
    id: 'r13',
    title: "HERE ONE MOMENT",
    author: "Liane Moriarty",
    year: 2024,
    clues: [
      { label: "Genre", text: "Literary Fiction / Family Drama" },
      { label: "Published", text: "Published in 2024" },
      { label: "Setting", text: "Australia, beginning on a delayed domestic flight" },
      { label: "Plot Hint", text: "An elderly woman on a stranded flight makes eerily specific predictions about how her fellow passengers will die" },
      { label: "Character", text: "The mysterious woman's pronouncements ripple through the lives of everyone on board" },
      { label: "Giveaway", text: "The novel explores how confronting the precise knowledge of mortality changes the choices people make" }
    ]
  },
  {
    id: 'r14',
    title: "WIND AND TRUTH",
    author: "Brandon Sanderson",
    year: 2024,
    clues: [
      { label: "Genre", text: "Epic Fantasy" },
      { label: "Published", text: "Published in 2024" },
      { label: "Setting", text: "The storm-ravaged world of Roshar in Sanderson's Cosmere universe" },
      { label: "Plot Hint", text: "The fifth and final book of the Stormlight Archive sees Kaladin and his allies face the ultimate confrontation" },
      { label: "Character", text: "Kaladin Stormblessed, a former slave who became a legendary warrior, faces his defining challenge" },
      { label: "Giveaway", text: "The conclusion of the first arc of The Stormlight Archive, one of fantasy's most ambitious series" }
    ]
  },
  {
    id: 'r15',
    title: "THE GREY WOLF",
    author: "Louise Penny",
    year: 2024,
    clues: [
      { label: "Genre", text: "Mystery / Literary Crime" },
      { label: "Published", text: "Published in 2024" },
      { label: "Setting", text: "Three Pines, a hidden village in Quebec, Canada" },
      { label: "Plot Hint", text: "Chief Inspector Gamache investigates a death connected to a far-reaching conspiracy threatening the country" },
      { label: "Character", text: "Armand Gamache must decide who to trust as danger closes in on everyone he loves" },
      { label: "Giveaway", text: "The eighteenth novel in Penny's beloved Three Pines mystery series" }
    ]
  }
];

// ── NYT #1 BESTSELLERS — LAST 10 YEARS (2015–2025) ─────────────────────────
const NYT_DECADE_ONES = [
  {
    id: 'd1',
    title: "THE NIGHTINGALE",
    author: "Kristin Hannah",
    year: 2015,
    clues: [
      { label: "Genre", text: "Historical Fiction / War Drama" },
      { label: "Published", text: "Published in 2015" },
      { label: "Setting", text: "Nazi-occupied France during World War II" },
      { label: "Plot Hint", text: "Two sisters take very different paths of resistance against the German occupation of their country" },
      { label: "Character", text: "Vianne hides Jewish children while her daring younger sister Isabelle joins the French Resistance" },
      { label: "Giveaway", text: "Isabelle becomes known as the Nightingale for her dangerous missions escorting downed Allied airmen to safety" }
    ]
  },
  {
    id: 'd2',
    title: "THE GIRL ON THE TRAIN",
    author: "Paula Hawkins",
    year: 2015,
    clues: [
      { label: "Genre", text: "Psychological Thriller" },
      { label: "Published", text: "Published in 2015" },
      { label: "Setting", text: "Suburban London and a daily commuter train route" },
      { label: "Plot Hint", text: "A troubled commuter who watches a couple from her train window becomes entangled in the woman's disappearance" },
      { label: "Character", text: "Rachel Watson's alcoholism clouds her memory of the crucial night a woman went missing" },
      { label: "Giveaway", text: "Three women narrate interlocking perspectives that lead to a shocking truth about who is really in danger" }
    ]
  },
  {
    id: 'd3',
    title: "LITTLE FIRES EVERYWHERE",
    author: "Celeste Ng",
    year: 2017,
    clues: [
      { label: "Genre", text: "Literary Fiction / Drama" },
      { label: "Published", text: "Published in 2017" },
      { label: "Setting", text: "Shaker Heights, Ohio — an idyllic, meticulously planned suburban community — in the 1990s" },
      { label: "Plot Hint", text: "Two families collide when a wandering artist and her daughter rent a home from a picture-perfect family" },
      { label: "Character", text: "Elena Richardson and Mia Warren represent two clashing ideas of motherhood and how to live" },
      { label: "Giveaway", text: "A heated custody battle over a Chinese-American baby tears the carefully ordered community apart" }
    ]
  },
  {
    id: 'd4',
    title: "WHERE THE CRAWDADS SING",
    author: "Delia Owens",
    year: 2018,
    clues: [
      { label: "Genre", text: "Mystery / Coming-of-age Fiction" },
      { label: "Published", text: "Published in 2018" },
      { label: "Setting", text: "The marshlands of coastal North Carolina from the 1950s through the 1960s" },
      { label: "Plot Hint", text: "A girl abandoned by her family raises herself in the marsh and later becomes a suspect in a local murder" },
      { label: "Character", text: "Kya Clark, known as the Marsh Girl, is feared and misunderstood by the town of Barkley Cove" },
      { label: "Giveaway", text: "Two romances and a murder trial frame her story of extraordinary resilience and self-reliance" }
    ]
  },
  {
    id: 'd5',
    title: "BECOMING",
    author: "Michelle Obama",
    year: 2018,
    clues: [
      { label: "Genre", text: "Memoir / Autobiography" },
      { label: "Published", text: "Published in 2018" },
      { label: "Setting", text: "Chicago's South Side to the White House and onto the world stage" },
      { label: "Plot Hint", text: "The former First Lady traces her journey from a working-class Chicago family to the highest levels of power" },
      { label: "Character", text: "The author reflects on her childhood, her marriage, and her eight years in the White House" },
      { label: "Giveaway", text: "It became the best-selling memoir of all time, with over seventeen million copies sold worldwide" }
    ]
  },
  {
    id: 'd6',
    title: "THE TATTOOIST OF AUSCHWITZ",
    author: "Heather Morris",
    year: 2018,
    clues: [
      { label: "Genre", text: "Historical Fiction / Romance" },
      { label: "Published", text: "Published in 2018" },
      { label: "Setting", text: "Auschwitz-Birkenau concentration camp during World War II" },
      { label: "Plot Hint", text: "A Slovakian prisoner is forced to tattoo the arms of fellow inmates and risks everything for a woman he loves" },
      { label: "Character", text: "Lale Sokolov and Gita Furman's love story unfolds against the horrors of the camp" },
      { label: "Giveaway", text: "Based on the real account of a Holocaust survivor who entrusted his story to the author before his death" }
    ]
  },
  {
    id: 'd7',
    title: "THE SILENT PATIENT",
    author: "Alex Michaelides",
    year: 2019,
    clues: [
      { label: "Genre", text: "Psychological Thriller" },
      { label: "Published", text: "Published in 2019" },
      { label: "Setting", text: "A secure forensic unit in London known as the Grove" },
      { label: "Plot Hint", text: "A famous painter shoots her husband five times in the face and then never speaks another word" },
      { label: "Character", text: "Criminal psychotherapist Theo Faber is obsessed with uncovering why Alicia Berenson went silent" },
      { label: "Giveaway", text: "The shocking twist in the final pages reframes everything the reader thought they understood about Theo" }
    ]
  },
  {
    id: 'd8',
    title: "THE VANISHING HALF",
    author: "Brit Bennett",
    year: 2020,
    clues: [
      { label: "Genre", text: "Literary Fiction / Historical Drama" },
      { label: "Published", text: "Published in 2020" },
      { label: "Setting", text: "A fictional Black community in the Deep South, spanning the 1950s through the 1990s" },
      { label: "Plot Hint", text: "Twin sisters grow up in the same town but choose to live in entirely different racial worlds" },
      { label: "Character", text: "Desiree and Stella Vignes diverge completely — one passes for white while the other returns home" },
      { label: "Giveaway", text: "The daughters of the estranged twins eventually find each other, mirroring their mothers' differences" }
    ]
  },
  {
    id: 'd9',
    title: "THE MIDNIGHT LIBRARY",
    author: "Matt Haig",
    year: 2020,
    clues: [
      { label: "Genre", text: "Fantasy / Philosophical Fiction" },
      { label: "Published", text: "Published in 2020" },
      { label: "Setting", text: "A mystical library that exists between life and death" },
      { label: "Plot Hint", text: "A woman who decides to end her life finds herself in a library containing books for every life she could have lived" },
      { label: "Character", text: "Nora Seed gets to explore alternate versions of herself before choosing whether to keep living" },
      { label: "Giveaway", text: "Each book in the library represents a different choice she could have made, a different version of her life" }
    ]
  },
  {
    id: 'd10',
    title: "ANXIOUS PEOPLE",
    author: "Fredrik Backman",
    year: 2020,
    clues: [
      { label: "Genre", text: "Literary Fiction / Dark Comedy" },
      { label: "Published", text: "Published in Swedish in 2019; English translation in 2020" },
      { label: "Setting", text: "A small Swedish town, centered on an apartment open house" },
      { label: "Plot Hint", text: "A desperate bank robber accidentally takes a group of strangers hostage at an apartment viewing" },
      { label: "Character", text: "The eclectic group of strangers — each hiding their own struggles — begin to genuinely help each other" },
      { label: "Giveaway", text: "The robber vanishes from a locked apartment without a trace, baffling the two small-town police officers" }
    ]
  },
  {
    id: 'd11',
    title: "THE INVISIBLE LIFE OF ADDIE LARUE",
    author: "V.E. Schwab",
    year: 2020,
    clues: [
      { label: "Genre", text: "Fantasy / Historical Fiction" },
      { label: "Published", text: "Published in 2020" },
      { label: "Setting", text: "France in the 1700s and New York City in 2013, among many other times and places" },
      { label: "Plot Hint", text: "A young woman makes a deal with a dark god to live forever but is cursed to be forgotten by everyone she meets" },
      { label: "Character", text: "Addie LaRue has lived for 300 years unseen, until a young bookseller named Henry somehow remembers her" },
      { label: "Giveaway", text: "For three centuries Addie has left her mark on history, art, and culture — but no one can ever recall her name" }
    ]
  },
  {
    id: 'd12',
    title: "MALIBU RISING",
    author: "Taylor Jenkins Reid",
    year: 2021,
    clues: [
      { label: "Genre", text: "Historical Fiction / Family Drama" },
      { label: "Published", text: "Published in 2021" },
      { label: "Setting", text: "Malibu, California during a single explosive night in August 1983" },
      { label: "Plot Hint", text: "Four famous siblings throw their legendary end-of-summer party, which ends with their Malibu home in flames" },
      { label: "Character", text: "The Riva siblings — Nina, Jay, Hud, and Kit — are the children of a famous and absent rock star father" },
      { label: "Giveaway", text: "The fire on the night of the party burns away the secrets that have been tearing the family apart for years" }
    ]
  },
  {
    id: 'd13',
    title: "PROJECT HAIL MARY",
    author: "Andy Weir",
    year: 2021,
    clues: [
      { label: "Genre", text: "Science Fiction / Adventure" },
      { label: "Published", text: "Published in 2021" },
      { label: "Setting", text: "Deep space aboard a small solo spacecraft, millions of miles from Earth" },
      { label: "Plot Hint", text: "An astronaut wakes up alone with no memory, and slowly realizes he may be humanity's last hope" },
      { label: "Character", text: "Ryland Grace, a former science teacher turned astronaut, discovers Earth is threatened by a microorganism dimming the sun" },
      { label: "Giveaway", text: "He forms a surprising and heartfelt friendship with an alien named Rocky who communicates through sound pulses" }
    ]
  },
  {
    id: 'd14',
    title: "IT ENDS WITH US",
    author: "Colleen Hoover",
    year: 2016,
    clues: [
      { label: "Genre", text: "Contemporary Romance / Drama" },
      { label: "Published", text: "First published in 2016; reached #1 NYT bestseller in 2022" },
      { label: "Setting", text: "Boston, Massachusetts" },
      { label: "Plot Hint", text: "A young woman falls for a charming neurosurgeon but finds herself trapped in a pattern mirroring her own upbringing" },
      { label: "Character", text: "Lily Bloom must confront the difference between love and the cycle of abuse she witnessed as a child" },
      { label: "Giveaway", text: "A deeply personal novel inspired by the author's own experiences with domestic violence" }
    ]
  },
  {
    id: 'd15',
    title: "LESSONS IN CHEMISTRY",
    author: "Bonnie Garmus",
    year: 2022,
    clues: [
      { label: "Genre", text: "Historical Fiction / Satire" },
      { label: "Published", text: "Published in 2022" },
      { label: "Setting", text: "Southern California in the early 1960s" },
      { label: "Plot Hint", text: "A female chemist is sidelined in her career and accidentally becomes the host of a revolutionary cooking show" },
      { label: "Character", text: "Elizabeth Zott is a no-nonsense scientist who refuses to be underestimated, especially by men" },
      { label: "Giveaway", text: "Her TV show 'Supper at Six' turns cooking into a covert lesson in chemistry, science, and female independence" }
    ]
  },
  {
    id: 'd16',
    title: "TOMORROW, AND TOMORROW, AND TOMORROW",
    author: "Gabrielle Zevin",
    year: 2022,
    clues: [
      { label: "Genre", text: "Literary Fiction / Contemporary Novel" },
      { label: "Published", text: "Published in 2022" },
      { label: "Setting", text: "Cambridge, Los Angeles, and the world of 1990s through 2000s video game design" },
      { label: "Plot Hint", text: "Two childhood friends spend decades designing video games together in a deeply creative and tangled partnership" },
      { label: "Character", text: "Sam Masur and Sadie Green's complicated relationship spans nearly thirty years of game-making and love" },
      { label: "Giveaway", text: "The title quotes Macbeth, and the novel argues that making games — like loving someone — is a form of art" }
    ]
  },
  {
    id: 'd17',
    title: "BABEL",
    author: "R.F. Kuang",
    year: 2022,
    clues: [
      { label: "Genre", text: "Dark Academic Fantasy / Historical Fiction" },
      { label: "Published", text: "Published in 2022" },
      { label: "Setting", text: "Oxford University and colonial Britain in the 1830s" },
      { label: "Plot Hint", text: "Scholars at Oxford's Royal Institute of Translation discover that the power of language literally fuels Britain's empire" },
      { label: "Character", text: "Robin Swift, a Chinese orphan raised in England, must choose between his beloved education and his own people" },
      { label: "Giveaway", text: "Silver bars engraved with matched translation pairs generate the magical force that drives the entire empire" }
    ]
  },
  {
    id: 'd18',
    title: "KLARA AND THE SUN",
    author: "Kazuo Ishiguro",
    year: 2021,
    clues: [
      { label: "Genre", text: "Science Fiction / Literary Fiction" },
      { label: "Published", text: "Published in 2021" },
      { label: "Setting", text: "A near-future America where Artificial Friends are sold in shops to accompany children" },
      { label: "Plot Hint", text: "A solar-powered AI observes the world with devoted attention as she waits in a shop window to be chosen" },
      { label: "Character", text: "Klara worships the Sun and wants only to be chosen by the sickly girl who keeps visiting her in the store" },
      { label: "Giveaway", text: "Nobel laureate Ishiguro's novel asks what it truly means to love another person — and what makes someone real" }
    ]
  }
];
