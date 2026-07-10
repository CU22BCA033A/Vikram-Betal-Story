export type StoryId =
  | 'three-princes-padmavati'
  | 'four-learned-brothers'
  | 'three-sensitive-men'
  | 'prince-clever-maiden'
  | 'merchants-son-princess'
  | 'brahmin-thief-demon'
  | 'faithful-wife'
  | 'three-suitors'
  | 'brave-prince'
  | 'king-and-ascetic'
  | 'prince-kept-promise'
  | 'four-brothers-lion'
  | 'self-sacrificing-prince'
  | 'merchants-daughter'
  | 'wise-minister'
  | 'king-gave-everything'
  | 'three-brahmins'
  | 'heroic-queen'
  | 'princess-and-parrot'
  | 'prince-and-yaksha'
  | 'two-friends'
  | 'devoted-son'
  | 'loyal-servant'
  | 'clever-judge'
  | 'final-tale-betal'

/** Each story is dressed into one of these shared, reusable 3D environment kits. */
export type EnvironmentId =
  | 'royal-court'
  | 'forest'
  | 'garden'
  | 'temple'
  | 'desert'
  | 'treasury'
  | 'river'
  | 'mountain'
  | 'night-spirits'
  | 'yogi-cave'

export interface NarrationBeat {
  /** Short scene-direction label shown as a small kicker above the text (optional) */
  kicker?: string
  text: string
  /** 0-1 progress hint used to drive ambient scene mood shifts */
  mood?: 'calm' | 'rising' | 'dramatic' | 'resolve'
}

export interface StoryMeta {
  id: StoryId
  order: number
  title: string
  subtitle: string
  teaser: string
  /** A friendly emoji shown on the story's portal */
  icon: string
  environment: EnvironmentId
  color: string
  colorSecondary: string
  narration: NarrationBeat[]
  riddle: {
    question: string
    answer: string
    resolution: string
    /** Overrides for the finale story, which isn't framed as a riddle */
    label?: string
    revealLabel?: string
    returnLabel?: string
    finishLabel?: string
  }
}

export const INTRO_NARRATION: NarrationBeat[] = [
  {
    kicker: 'Once upon a time...',
    text: 'In the magical kingdom of Ujjaini lived a brave and clever king named Vikramaditya.',
    mood: 'calm',
  },
  {
    text: 'One day, a mysterious traveler asked King Vikram for a special favor: bring back a magical spirit named Betal, who lived high in a great banyan tree.',
    mood: 'calm',
  },
  {
    text: 'Betal turned out to be a fun, riddle-loving spirit who loved telling stories more than anything in the whole world!',
    mood: 'calm',
  },
  {
    text: '"I\'ll come with you," said Betal with a grin, "but only if you listen to my stories. And if you know the answer to my riddle, you must say it out loud!"',
    mood: 'rising',
  },
  {
    text: '"But the moment you speak," Betal warned playfully, "I\'ll zoom right back to my tree — and you\'ll have to start your walk all over again!"',
    mood: 'rising',
  },
  {
    text: 'And so began their magical journey together — story after story, riddle after riddle, adventure after adventure.',
    mood: 'resolve',
  },
  {
    text: 'Now it\'s YOUR turn to join Vikram and Betal! Which story would you like to hear first?',
    mood: 'resolve',
  },
]

export const STORIES: StoryMeta[] = [
  {
    id: 'three-princes-padmavati',
    order: 1,
    title: 'The Three Princes and Princess Padmavati',
    subtitle: 'Three special gifts, one true hero',
    teaser: 'Three clever princes travel to win a princess\'s hand — but only one gift truly saves the day!',
    icon: '👑',
    environment: 'royal-court',
    color: '#ff6b6b',
    colorSecondary: '#ffd166',
    narration: [
      { kicker: "Betal's tale begins...", text: 'In the sunny kingdom of Kanchanpur, three princes set off to win the hand of clever Princess Padmavati.', mood: 'calm' },
      { text: 'The first prince could taste one drop of water and name the well it came from. The second could smell a flower and name the mountain it grew on!', mood: 'calm' },
      { text: 'The third prince noticed tiny details no one else ever saw — even a single loose thread on a carpet.', mood: 'calm' },
      { text: 'When bandits blocked their road, only the sharp-eyed third prince spotted the danger first and warned the others just in time.', mood: 'rising' },
    ],
    riddle: {
      question: "Betal grins: \"Tell me, King — which prince's special gift actually helped save the group?\"",
      answer: 'The third prince, who noticed the danger.',
      resolution: 'Vikram smiles: "Noticing danger helps everyone — tasting well water is just a fun party trick!" Betal laughs and whooshes back to his tree.',
    },
  },
  {
    id: 'four-learned-brothers',
    order: 2,
    title: 'The Four Learned Brothers',
    subtitle: 'Four magic skills, one wise choice',
    teaser: 'Four brothers combine their magical skills and accidentally bring a bones to life — with a wild result!',
    icon: '📚',
    environment: 'forest',
    color: '#57cc99',
    colorSecondary: '#ffe08a',
    narration: [
      { kicker: "Betal's tale begins...", text: 'Four brothers each learned a different kind of magic: finding bones, growing flesh, growing skin, and breathing in life itself.', mood: 'calm' },
      { text: 'Wandering through a colorful forest, they found old lion bones and decided to try their magic all at once, just for fun.', mood: 'calm' },
      { text: 'Whoosh! The bones became a real, roaring lion cub — bigger and wilder than any of them expected!', mood: 'rising' },
      { text: 'The wisest brother quickly sang a gentle lullaby charm to calm the cub, and it became their loyal, friendly protector.', mood: 'resolve' },
    ],
    riddle: {
      question: "Betal asks: \"Tell me, King — which brother's skill mattered most that day?\"",
      answer: "The wisest brother's calming song.",
      resolution: 'Vikram answers: "Powerful magic without wisdom can be dangerous — his calm thinking saved everyone." Betal chuckles and vanishes back into the branches.',
    },
  },
  {
    id: 'three-sensitive-men',
    order: 3,
    title: 'The Three Sensitive Men',
    subtitle: 'Whose super-sense saves the day?',
    teaser: 'Three men are famous for noticing the tiniest things — but only one super-sense turns out to be truly useful!',
    icon: '🤴',
    environment: 'royal-court',
    color: '#4361ee',
    colorSecondary: '#a0c4ff',
    narration: [
      { kicker: "Betal's tale begins...", text: 'Three men in the same village were famous for being extremely sensitive to the smallest things.', mood: 'calm' },
      { text: 'One could not sleep with a single flower petal under his mattress. Another could smell smoke from a mile away!', mood: 'calm' },
      { text: 'The third refused to eat rice if even one single grain was undercooked.', mood: 'calm' },
      { text: 'One evening, a tiny kitchen fire began to smoulder — and only one man\'s super-sense could stop disaster in time.', mood: 'rising' },
    ],
    riddle: {
      question: 'Betal chuckles: "Tell me, King — whose sensitivity truly saved the day?"',
      answer: 'The man who could smell smoke from far away.',
      resolution: 'Vikram says, "A gift is only golden when it helps others — his smoke-smelling nose kept everyone safe!" Betal grins and zips back to his tree.',
    },
  },
  {
    id: 'prince-clever-maiden',
    order: 4,
    title: 'The Prince and the Clever Maiden',
    subtitle: 'A riddle contest with a happy twist',
    teaser: 'A riddle-loving prince meets his match in a village girl cleverer than any crown.',
    icon: '🌸',
    environment: 'garden',
    color: '#f72585',
    colorSecondary: '#ffb3d9',
    narration: [
      { kicker: "Betal's tale begins...", text: 'Prince Chandra adored riddles so much, he promised to marry only someone who could out-riddle him.', mood: 'calm' },
      { text: 'In a blooming garden village, he met Meera, a girl as clever and quick as a fox.', mood: 'calm' },
      { text: 'She answered his three hardest riddles without even pausing to think!', mood: 'rising' },
      { text: 'Impressed (and a little red in the face), the prince asked her to marry him right there among the flowers.', mood: 'resolve' },
    ],
    riddle: {
      question: 'Betal asks: "Tell me, King — what did the prince learn that day?"',
      answer: 'That a clever mind matters more than a crown.',
      resolution: 'Vikram nods, "He learned to value wisdom over titles." Betal giggles and swoops off into the night sky.',
    },
  },
  {
    id: 'merchants-son-princess',
    order: 5,
    title: "The Merchant's Son and the Princess",
    subtitle: 'Kindness across the golden sands',
    teaser: 'A merchant\'s son shares his water with a lost princess in the desert, expecting nothing in return.',
    icon: '🐫',
    environment: 'desert',
    color: '#ff9f1c',
    colorSecondary: '#ffd6a5',
    narration: [
      { kicker: "Betal's tale begins...", text: 'A merchant\'s son named Arjun crossed the golden desert with a caravan full of silk and spices.', mood: 'calm' },
      { text: 'He found Princess Tara, lost from her own caravan, and shared his water and food without asking for anything back.', mood: 'calm' },
      { text: 'When her father the king offered Arjun a chest of gold as thanks, Arjun asked only to be her friend.', mood: 'rising' },
      { text: 'The king was so moved that he invited Arjun to the palace — and friendship soon bloomed into something even more special.', mood: 'resolve' },
    ],
    riddle: {
      question: 'Betal smiles: "Tell me, King — why did the king trust Arjun the most?"',
      answer: 'Because he was kind without expecting a reward.',
      resolution: 'Vikram answers, "True kindness never asks what it will get back." Betal laughs warmly and disappears into the dunes of moonlight.',
    },
  },
  {
    id: 'brahmin-thief-demon',
    order: 6,
    title: 'The Brahmin, the Thief, and the Demon',
    subtitle: 'Working together beats a tricky spirit',
    teaser: 'A wise man, a sneaky thief, and a lost traveler team up to outsmart a mischievous forest spirit.',
    icon: '👹',
    environment: 'night-spirits',
    color: '#7209b7',
    colorSecondary: '#c77dff',
    narration: [
      { kicker: "Betal's tale begins...", text: 'A brahmin, a thief, and a lost traveler were caught together in a glowing, enchanted forest at nightfall.', mood: 'calm' },
      { text: 'A mischievous spirit appeared and said only ONE of them could pass safely — they\'d have to prove their worth.', mood: 'rising' },
      { text: 'The brahmin offered wisdom, the thief offered clever tricks, and the traveler simply offered kindness to the others.', mood: 'rising' },
      { text: 'The spirit, surprised, let all three pass together — impressed that they helped each other instead of competing.', mood: 'resolve' },
    ],
    riddle: {
      question: 'Betal grins: "Tell me, King — what changed the spirit\'s mind?"',
      answer: 'Seeing them help each other instead of fighting.',
      resolution: 'Vikram answers, "Teamwork surprises even tricky spirits." Betal cackles and flits back to his banyan branch.',
    },
  },
  {
    id: 'faithful-wife',
    order: 7,
    title: 'The Faithful Wife',
    subtitle: 'A promise kept through every storm',
    teaser: 'A merchant\'s wife waits faithfully for her husband\'s return, no matter how long it takes.',
    icon: '💍',
    environment: 'temple',
    color: '#e63946',
    colorSecondary: '#ffccd5',
    narration: [
      { kicker: "Betal's tale begins...", text: 'A merchant\'s wife named Savitri promised to wait for her husband\'s safe return from his long sea voyage.', mood: 'calm' },
      { text: 'Years passed, and neighbors said he was surely lost — urging her to give up hope.', mood: 'calm' },
      { text: 'She refused, tending their garden and lighting a lamp for him faithfully every single night.', mood: 'rising' },
      { text: 'One stormy night, a familiar bell rang at the door — her husband, alive at last, grateful beyond words for her faith.', mood: 'resolve' },
    ],
    riddle: {
      question: 'Betal asks softly: "Tell me, King — what kept Savitri strong all those years?"',
      answer: 'Her promise, and her faith in someone she loved.',
      resolution: 'Vikram answers, "A promise kept with love can outlast any storm." Betal nods and drifts back into the dark.',
    },
  },
  {
    id: 'three-suitors',
    order: 8,
    title: 'The Three Suitors',
    subtitle: 'Whose love was the most surprising?',
    teaser: 'A princess falls into an enchanted sleep, and three very different men try to help her.',
    icon: '🌹',
    environment: 'garden',
    color: '#9b5de5',
    colorSecondary: '#f1c0e8',
    narration: [
      { kicker: "Betal's tale begins...", text: 'Princess Madanasena fell into a deep, enchanted sleep after touching a cursed thorn on her wedding day.', mood: 'calm' },
      { text: 'Her husband stayed by her side every single day, never leaving her garden window.', mood: 'calm' },
      { text: 'A wandering healer searched every kingdom for a cure, carrying her memory with him wherever he went.', mood: 'rising' },
      { text: 'A humble gardener, who had only ever seen her smile once, planted an entire garden of healing flowers just for her.', mood: 'resolve' },
    ],
    riddle: {
      question: 'Betal asks: "Tell me, King — whose love was the most surprising?"',
      answer: 'The gardener\'s.',
      resolution: 'Vikram says, "He gave the most, and expected nothing back — that is love\'s truest form." Betal sighs happily and returns to his tree.',
    },
  },
  {
    id: 'brave-prince',
    order: 9,
    title: 'The Brave Prince',
    subtitle: 'A climb that tests more than courage',
    teaser: 'A prince climbs the tallest mountain in the kingdom — and learns that kindness matters more than strength.',
    icon: '⚔️',
    environment: 'mountain',
    color: '#219ebc',
    colorSecondary: '#a2d6f9',
    narration: [
      { kicker: "Betal's tale begins...", text: 'Prince Veer set out to climb the tallest mountain in the kingdom to ring the ancient Sky Bell.', mood: 'calm' },
      { text: 'Storms, sharp cliffs, and tricky riddles from mountain spirits blocked his path again and again.', mood: 'rising' },
      { text: 'He never turned back — and even stopped to help a shivering baby yak stuck on a ledge.', mood: 'rising' },
      { text: 'At the very peak, the Sky Bell rang all on its own — magic recognizing his true bravery and kindness.', mood: 'resolve' },
    ],
    riddle: {
      question: 'Betal asks: "Tell me, King — what truly made Prince Veer brave?"',
      answer: 'His kindness, even when things were hard.',
      resolution: 'Vikram answers, "Bravery isn\'t just climbing — it\'s helping others along the way." Betal chimes happily and flies off.',
    },
  },
  {
    id: 'king-and-ascetic',
    order: 10,
    title: 'The King and the Ascetic',
    subtitle: 'The richest gift of all',
    teaser: 'A king offers a meditating ascetic his whole treasury — but the ascetic wants nothing at all.',
    icon: '🧘',
    environment: 'temple',
    color: '#fb8500',
    colorSecondary: '#ffd6a5',
    narration: [
      { kicker: "Betal's tale begins...", text: 'A wise king met an old ascetic meditating quietly at the edge of his kingdom.', mood: 'calm' },
      { text: 'The king offered him gold, palaces, even his own throne — but the ascetic wanted nothing.', mood: 'calm' },
      { text: 'Curious, the king finally asked why he refused it all.', mood: 'rising' },
      { text: 'The ascetic simply smiled: "I already have everything I need — peace."', mood: 'resolve' },
    ],
    riddle: {
      question: 'Betal asks: "Tell me, King — what did the king learn from the ascetic?"',
      answer: 'True riches are peace and contentment, not gold.',
      resolution: 'Vikram nods thoughtfully, "A calm heart is worth more than any treasury." Betal hums approvingly and returns to his tree.',
    },
  },
  {
    id: 'prince-kept-promise',
    order: 11,
    title: 'The Prince Who Kept His Promise',
    subtitle: 'A promise worth more than any reward',
    teaser: 'A prince promises to protect the smallest village in his kingdom — and refuses every bribe to break that promise.',
    icon: '🤝',
    environment: 'mountain',
    color: '#06d6a0',
    colorSecondary: '#b8f2e6',
    narration: [
      { kicker: "Betal's tale begins...", text: 'Prince Aditya promised his father he would always protect the kingdom\'s smallest village, no matter what.', mood: 'calm' },
      { text: 'Years later, a powerful lord offered him riches to abandon that village for a bigger, richer one instead.', mood: 'rising' },
      { text: 'Aditya refused every single offer, remembering the promise he had made.', mood: 'rising' },
      { text: 'His loyalty inspired the whole kingdom, and that small village became the safest, happiest place in the land.', mood: 'resolve' },
    ],
    riddle: {
      question: 'Betal asks: "Tell me, King — why did Aditya refuse the bribe?"',
      answer: 'Because a promise matters more than any reward.',
      resolution: 'Vikram answers, "Keeping your word is worth more than gold." Betal smiles and soars back to his branch.',
    },
  },
  {
    id: 'four-brothers-lion',
    order: 12,
    title: 'The Four Brothers and the Lion',
    subtitle: 'Teamwork finds the way home',
    teaser: 'Four lost brothers meet a great golden lion who will only help them if they work together.',
    icon: '🦁',
    environment: 'forest',
    color: '#f8961e',
    colorSecondary: '#ffd6a5',
    narration: [
      { kicker: "Betal's tale begins...", text: 'Four brothers got lost deep in a colorful forest while searching for a magic fruit to heal their sick mother.', mood: 'calm' },
      { text: 'A great golden lion offered to guide them home — but only if they proved they could work as a team.', mood: 'rising' },
      { text: 'Each brother helped differently: one tracked the path, one found food, one sang songs to keep spirits high.', mood: 'rising' },
      { text: 'The lion led them straight to the magic fruit tree, impressed by how well they worked together.', mood: 'resolve' },
    ],
    riddle: {
      question: 'Betal asks: "Tell me, King — why did the lion help the brothers?"',
      answer: 'Because they worked together as a team.',
      resolution: 'Vikram says, "Teamwork turns four small helpers into one big solution." Betal purrs with delight and vanishes.',
    },
  },
  {
    id: 'self-sacrificing-prince',
    order: 13,
    title: 'The Self-Sacrificing Prince',
    subtitle: 'A prince who gave up comfort, not himself',
    teaser: 'When drought strikes his kingdom, a prince gives up his comforts to work side by side with his people.',
    icon: '💛',
    environment: 'temple',
    color: '#ffd166',
    colorSecondary: '#fff3b0',
    narration: [
      { kicker: "Betal's tale begins...", text: 'A terrible drought struck the kingdom, and the royal astrologers said only a great sacrifice could bring rain.', mood: 'calm' },
      { text: 'Prince Ravi gave up his palace comforts, gave away his jewels, and slept in the fields with the farmers.', mood: 'rising' },
      { text: 'He worked every single day beside his people, planting new crops and praying together with them.', mood: 'rising' },
      { text: 'The rains finally came — not from magic alone, but because the whole kingdom worked together, inspired by their prince.', mood: 'resolve' },
    ],
    riddle: {
      question: 'Betal asks: "Tell me, King — what was the prince\'s true sacrifice?"',
      answer: 'His comfort and pride, not his life.',
      resolution: 'Vikram answers, "Service and humility inspired an entire kingdom." Betal glows warmly and floats away.',
    },
  },
  {
    id: 'merchants-daughter',
    order: 14,
    title: "The Merchant's Daughter",
    subtitle: 'A river girl braves the storm',
    teaser: 'A merchant\'s daughter who knows every current of the river sets out alone to rescue her father.',
    icon: '⛵',
    environment: 'river',
    color: '#00bbf9',
    colorSecondary: '#90e0ef',
    narration: [
      { kicker: "Betal's tale begins...", text: 'A merchant\'s daughter named Priya loved the river more than any palace, and knew every current by heart.', mood: 'calm' },
      { text: 'When her father\'s trading boat got lost in a sudden storm, everyone in the village said it was hopeless.', mood: 'rising' },
      { text: 'Priya set out alone in her small boat, reading the river\'s currents to track exactly where they had drifted.', mood: 'rising' },
      { text: 'She guided her father\'s boat safely home, proving that knowledge and courage can beat any storm.', mood: 'resolve' },
    ],
    riddle: {
      question: 'Betal asks: "Tell me, King — what saved the merchant\'s boat?"',
      answer: "Priya's courage and her knowledge of the river.",
      resolution: 'Vikram answers, "Skill and bravery together can outmatch any storm." Betal ripples with laughter and drifts off.',
    },
  },
  {
    id: 'wise-minister',
    order: 15,
    title: 'The Wise Minister',
    subtitle: 'Kindness that asks for no credit',
    teaser: 'An old minister quietly gives away his own salary to the poor — and is wrongly blamed for it!',
    icon: '🦉',
    environment: 'royal-court',
    color: '#43aa8b',
    colorSecondary: '#90e0ef',
    narration: [
      { kicker: "Betal's tale begins...", text: 'A young king inherited the throne with little experience — luckily, his old minister quietly guided every decision.', mood: 'calm' },
      { text: 'The minister never took credit for any of his good advice, always crediting the young king instead.', mood: 'calm' },
      { text: 'One day, jealous nobles accused the minister of secretly stealing from the treasury.', mood: 'rising' },
      { text: 'The king investigated and discovered the minister had actually been quietly giving his own salary to the poor.', mood: 'resolve' },
    ],
    riddle: {
      question: 'Betal asks: "Tell me, King — what kind of wisdom did the minister show?"',
      answer: "Quiet kindness that doesn't need praise.",
      resolution: 'Vikram says, "True wisdom serves others without needing applause." Betal claps his wings and disappears.',
    },
  },
  {
    id: 'king-gave-everything',
    order: 16,
    title: 'The King Who Gave Everything',
    subtitle: 'A test of endless generosity',
    teaser: 'A famously generous king is tested by a curious visitor who asks for just three small steps of land.',
    icon: '🎁',
    environment: 'treasury',
    color: '#ffb703',
    colorSecondary: '#ffe8a3',
    narration: [
      { kicker: "Betal's tale begins...", text: 'King Bali was famous across the land for never refusing anyone who asked him for help.', mood: 'calm' },
      { text: 'One day, a small, curious traveler asked for just three steps of land — the king agreed without a second thought.', mood: 'calm' },
      { text: 'The traveler grew taller and taller, until his three steps covered the whole sky, earth, and sea!', mood: 'rising' },
      { text: 'Impressed by Bali\'s endless generosity even when tricked, the traveler blessed his kingdom to prosper forever.', mood: 'resolve' },
    ],
    riddle: {
      question: 'Betal asks: "Tell me, King — why was Bali\'s gift so powerful?"',
      answer: 'He gave without asking why, or how much it would cost him.',
      resolution: 'Vikram answers, "Generosity with no conditions is the rarest treasure of all." Betal glimmers gold and returns to his tree.',
    },
  },
  {
    id: 'three-brahmins',
    order: 17,
    title: 'The Three Brahmins',
    subtitle: 'Three skills are stronger than one',
    teaser: 'Three friends with very different talents get caught in a storm — and discover their skills work best together.',
    icon: '📿',
    environment: 'forest',
    color: '#8ac926',
    colorSecondary: '#d9f2b4',
    narration: [
      { kicker: "Betal's tale begins...", text: 'Three brahmin friends traveled through a forest, each carrying one favorite skill: singing, cooking, and star-reading.', mood: 'calm' },
      { text: 'A sudden storm trapped them deep in the woods without shelter or food.', mood: 'rising' },
      { text: 'Using their combined skills — cooking a warm meal, singing to stay calm, and reading the stars to find the path — they pushed on together.', mood: 'rising' },
      { text: 'By morning they were safely home, realizing their different skills were far stronger together than alone.', mood: 'resolve' },
    ],
    riddle: {
      question: 'Betal asks: "Tell me, King — what really got the three brahmins through the storm?"',
      answer: 'Combining their different skills together.',
      resolution: 'Vikram answers, "Different talents, working as one, can solve almost anything." Betal chuckles and drifts back home.',
    },
  },
  {
    id: 'heroic-queen',
    order: 18,
    title: 'The Heroic Queen',
    subtitle: 'Brave AND clever wins the day',
    teaser: 'When raiders threaten her kingdom, a queen leads her own soldiers into the mountains with a clever plan.',
    icon: '🛡️',
    environment: 'mountain',
    color: '#577590',
    colorSecondary: '#a8c5d1',
    narration: [
      { kicker: "Betal's tale begins...", text: 'When raiders threatened her kingdom, Queen Rani did not hide — she led her own soldiers straight into the mountains.', mood: 'calm' },
      { text: 'Instead of only fighting, she out-thought the raiders using clever mountain traps and hidden paths.', mood: 'rising' },
      { text: 'Her bravery and clever planning stopped the raiders without much fighting at all.', mood: 'rising' },
      { text: 'The people cheered Queen Rani as their true hero — braver and smarter than any warrior before her.', mood: 'resolve' },
    ],
    riddle: {
      question: 'Betal asks: "Tell me, King — what made Queen Rani a true hero?"',
      answer: 'Her bravery AND her clever thinking together.',
      resolution: 'Vikram nods, "Strength alone is not enough — cleverness makes a hero unstoppable." Betal salutes playfully and flies off.',
    },
  },
  {
    id: 'princess-and-parrot',
    order: 19,
    title: 'The Princess and the Parrot',
    subtitle: 'A little bird with a big warning',
    teaser: 'A princess\'s magical talking parrot always tells the truth — even when it\'s hard to hear.',
    icon: '🦜',
    environment: 'garden',
    color: '#2ec4b6',
    colorSecondary: '#aef3e7',
    narration: [
      { kicker: "Betal's tale begins...", text: 'Princess Chandni had a magical talking parrot who always warned her whenever danger was near.', mood: 'calm' },
      { text: 'One day, her parrot warned her not to trust a smooth-talking prince who had come to visit.', mood: 'rising' },
      { text: 'She listened carefully, and soon discovered the visiting prince had been lying about his kingdom the whole time.', mood: 'rising' },
      { text: 'Thanks to her clever parrot, the princess avoided the trickster and kept her family safe.', mood: 'resolve' },
    ],
    riddle: {
      question: 'Betal asks: "Tell me, King — why did the princess trust her parrot?"',
      answer: 'It had always told her the truth before, even when it was hard.',
      resolution: 'Vikram answers, "Trust is earned through honesty, even in small moments." Betal squawks with laughter and flies away.',
    },
  },
  {
    id: 'prince-and-yaksha',
    order: 20,
    title: 'The Prince and the Yaksha',
    subtitle: 'Honesty lights the way home',
    teaser: 'A lost prince meets a magical tree-guardian who will only let him pass if he answers honestly.',
    icon: '✨',
    environment: 'night-spirits',
    color: '#6a4c93',
    colorSecondary: '#cbb8e8',
    narration: [
      { kicker: "Betal's tale begins...", text: 'Prince Dev got lost in a glowing forest at night and met a Yaksha, a magical guardian spirit of the trees.', mood: 'calm' },
      { text: 'The Yaksha said he could leave only if he honestly answered three fair riddles.', mood: 'rising' },
      { text: 'Dev answered kindly and truthfully — even admitting once when he simply didn\'t know the answer.', mood: 'rising' },
      { text: 'The Yaksha, delighted by his honesty, let him go and gifted him a glowing lantern to light his way home.', mood: 'resolve' },
    ],
    riddle: {
      question: 'Betal asks: "Tell me, King — why did the Yaksha reward Prince Dev?"',
      answer: "His honesty, even when he didn't know an answer.",
      resolution: 'Vikram says, "Honesty is worth more than always pretending to be right." Betal\'s eyes twinkle and he fades into the glow.',
    },
  },
  {
    id: 'two-friends',
    order: 21,
    title: 'The Two Friends',
    subtitle: 'A friendship that crosses any distance',
    teaser: 'When his best friend falls ill, a boy walks for days through a wild forest to reach him.',
    icon: '🧑‍🤝‍🧑',
    environment: 'forest',
    color: '#f15bb5',
    colorSecondary: '#ffc8dd',
    narration: [
      { kicker: "Betal's tale begins...", text: 'Best friends Arjun and Kabir promised to always help each other, no matter the danger.', mood: 'calm' },
      { text: 'When Arjun fell seriously ill in a faraway village, Kabir walked for days through a wild forest to reach him.', mood: 'rising' },
      { text: 'He faced storms and hungry nights, but never once thought about turning back.', mood: 'rising' },
      { text: 'Kabir arrived just in time with medicine, proving that true friendship can cross any distance.', mood: 'resolve' },
    ],
    riddle: {
      question: 'Betal asks: "Tell me, King — what kept Kabir going through the forest?"',
      answer: 'His promise and his love for his friend.',
      resolution: 'Vikram answers, "A true friend\'s promise is stronger than any obstacle." Betal smiles warmly and returns to his tree.',
    },
  },
  {
    id: 'devoted-son',
    order: 22,
    title: 'The Devoted Son',
    subtitle: 'Carrying his parents with joy',
    teaser: 'A devoted son carries his elderly parents on a long pilgrimage, singing to keep them cheerful.',
    icon: '🙏',
    environment: 'temple',
    color: '#fee440',
    colorSecondary: '#fff3b0',
    narration: [
      { kicker: "Betal's tale begins...", text: "A poor farmer's son named Shravan carried his blind, elderly parents in two baskets so they could go on pilgrimage.", mood: 'calm' },
      { text: 'He walked for months, singing songs to keep them cheerful and never once complaining.', mood: 'calm' },
      { text: 'A passing king was amazed by his devotion and offered him great riches.', mood: 'rising' },
      { text: "Shravan politely refused — his parents' happiness was already the only reward he needed.", mood: 'resolve' },
    ],
    riddle: {
      question: "Betal asks: \"Tell me, King — what was Shravan's true treasure?\"",
      answer: 'The joy of caring for his parents.',
      resolution: 'Vikram says, "Love given freely is worth more than any riches." Betal glows softly and drifts back to the tree.',
    },
  },
  {
    id: 'loyal-servant',
    order: 23,
    title: 'The Loyal Servant',
    subtitle: 'A quiet hero saves the crown',
    teaser: 'A humble palace servant is the only one who notices thieves plotting in the shadows.',
    icon: '🛡️',
    environment: 'royal-court',
    color: '#ff477e',
    colorSecondary: '#ffb3c6',
    narration: [
      { kicker: "Betal's tale begins...", text: 'A humble servant named Hari worked quietly in the palace kitchens for many years.', mood: 'calm' },
      { text: 'One night, thieves plotted to sneak in and steal the king\'s crown — but only Hari noticed something was wrong.', mood: 'rising' },
      { text: 'Risking his own safety, he raised the alarm and stopped the thieves just in time.', mood: 'rising' },
      { text: 'The grateful king made Hari his most trusted advisor, proving loyalty matters more than rank.', mood: 'resolve' },
    ],
    riddle: {
      question: "Betal asks: \"Tell me, King — what made Hari the palace's true hero?\"",
      answer: 'His loyalty and courage, even without a fancy title.',
      resolution: 'Vikram answers, "A brave heart matters more than a grand title." Betal salutes and vanishes with a chuckle.',
    },
  },
  {
    id: 'clever-judge',
    order: 24,
    title: 'The Clever Judge',
    subtitle: 'Letting the truth show itself',
    teaser: 'Two merchants both claim the same beautiful parrot — can a clever judge find out whose it really is?',
    icon: '⚖️',
    environment: 'royal-court',
    color: '#4cc9f0',
    colorSecondary: '#caf0f8',
    narration: [
      { kicker: "Betal's tale begins...", text: 'Two merchants each claimed the very same beautiful blue parrot belonged to them.', mood: 'calm' },
      { text: 'The clever village judge, Meera, listened carefully to both of their stories without taking sides.', mood: 'calm' },
      { text: 'She asked for the parrot\'s cage to be opened in a wide-open field, far away from both merchants.', mood: 'rising' },
      { text: "The parrot flew straight to its true owner's shoulder, and the truth was clear to everyone watching.", mood: 'resolve' },
    ],
    riddle: {
      question: 'Betal asks: "Tell me, King — how did Judge Meera find the truth?"',
      answer: 'She let the parrot show the truth instead of guessing.',
      resolution: 'Vikram says, "The cleverest answers sometimes come from patience, not force." Betal cheers and returns to his branch.',
    },
  },
  {
    id: 'final-tale-betal',
    order: 25,
    title: 'The Final Tale of Betal',
    subtitle: "Betal's greatest secret — and Vikram's bravest moment",
    teaser: "After twenty-four tales, Betal reveals a dangerous secret that will test King Vikram's courage one last time.",
    icon: '🦇',
    environment: 'yogi-cave',
    color: '#5a2a9e',
    colorSecondary: '#c9a6ff',
    narration: [
      {
        kicker: 'The final night...',
        text: 'After twenty-four tales, Betal finally spoke seriously: "Vikram, you have proven your wisdom every single time — but tonight, I must warn you of the truth."',
        mood: 'calm',
      },
      {
        text: 'The ascetic waiting for us, Kshantishila, is not holy at all — he means to use dark magic on YOU tonight to gain terrible power!',
        mood: 'rising',
      },
      {
        text: '"The moment you bow before him as he asks," Betal warned, "he will strike. This time, be ready — and act first, and bravely."',
        mood: 'dramatic',
      },
      {
        text: 'Grateful for Betal\'s honesty across all their nights together, King Vikram thanked his strange, riddle-loving friend and walked forward with newfound courage.',
        mood: 'resolve',
      },
    ],
    riddle: {
      label: "Betal's Final Warning",
      question: 'Betal looks at Vikram closely one last time: "Will you trust me, King — even without a riddle to prove it?"',
      answer: 'Yes — Vikram trusts Betal completely.',
      resolution:
        'Just as Betal warned, the false ascetic raised a hidden dagger the moment Vikram bowed — but Vikram, ready this time, stopped him and shattered his dark magic for good. Betal smiled: "You didn\'t just answer riddles all these nights, King — you earned real wisdom." And with that, the ancient spirit vanished into the moonlight, his watch over Vikram finally, happily complete. The End! 🎉',
      revealLabel: 'Face the Yogi',
      returnLabel: 'Return to the Banyan Tree 🌳',
      finishLabel: 'Hear the Final Warning ⚡',
    },
  },
]

export const getStory = (id: StoryId): StoryMeta => {
  const story = STORIES.find((s) => s.id === id)
  if (!story) throw new Error(`Unknown story id: ${id}`)
  return story
}
