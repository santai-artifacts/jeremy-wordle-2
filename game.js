// Word list - common 5-letter words
const WORD_LIST = [
    'ABOUT', 'ABOVE', 'ABUSE', 'ACTOR', 'ACUTE', 'ADMIT', 'ADOPT', 'ADULT', 'AFTER',
    'AGAIN', 'AGENT', 'AGREE', 'AHEAD', 'ALARM', 'ALBUM', 'ALERT', 'ALIEN', 'ALIGN',
    'ALIKE', 'ALIVE', 'ALLOW', 'ALLOY', 'ALONE', 'ALONG', 'ALTER', 'ANGEL', 'ANGER',
    'ANGLE', 'ANGRY', 'APART', 'APPLE', 'APPLY', 'ARENA', 'ARGUE', 'ARISE', 'ARRAY',
    'ARROW', 'ASIDE', 'ASSET', 'AUDIO', 'AUDIT', 'AVAIL', 'AWAIT', 'AWAKE', 'AWARD',
    'AWARE', 'BADLY', 'BAKER', 'BASES', 'BASIC', 'BASIS', 'BEACH', 'BEGAN', 'BEGIN',
    'BEING', 'BELOW', 'BENCH', 'BILLY', 'BIRTH', 'BLACK', 'BLADE', 'BLAME', 'BLANK',
    'BLAST', 'BLEED', 'BLEND', 'BLESS', 'BLIND', 'BLOCK', 'BLOOD', 'BLOOM', 'BLOWN',
    'BOARD', 'BOOST', 'BOOTH', 'BOUND', 'BRAIN', 'BRAND', 'BRASS', 'BRAVE', 'BREAD',
    'BREAK', 'BREED', 'BRIEF', 'BRING', 'BRINK', 'BRISK', 'BROAD', 'BROKE', 'BROWN',
    'BUILD', 'BUILT', 'BUYER', 'CABLE', 'CALIF', 'CALLS', 'CANAL', 'CANDY', 'CANON',
    'CAPER', 'CARGO', 'CAROL', 'CARRY', 'CASES', 'CATCH', 'CAUSE', 'CHAIN', 'CHAIR',
    'CHALK', 'CHAMP', 'CHANT', 'CHAOS', 'CHARM', 'CHART', 'CHASE', 'CHEAP', 'CHEAT',
    'CHECK', 'CHESS', 'CHEST', 'CHIEF', 'CHILD', 'CHINA', 'CHOSE', 'CIVIL', 'CLAIM',
    'CLASS', 'CLEAN', 'CLEAR', 'CLICK', 'CLIFF', 'CLIMB', 'CLOCK', 'CLOSE', 'CLOTH',
    'CLOUD', 'CLOWN', 'COACH', 'COAST', 'COULD', 'COUNT', 'COURT', 'COVER', 'CRACK',
    'CRAFT', 'CRASH', 'CRAZY', 'CREAM', 'CRIME', 'CRISP', 'CROSS', 'CROWD', 'CROWN',
    'CRUDE', 'CRUSH', 'CURVE', 'CYCLE', 'DAILY', 'DANCE', 'DATED', 'DEALT', 'DEATH',
    'DEBUT', 'DELAY', 'DELTA', 'DENSE', 'DEPTH', 'DOING', 'DOUBT', 'DRAFT', 'DRAMA',
    'DRANK', 'DRAWN', 'DREAM', 'DRESS', 'DRIED', 'DRIFT', 'DRINK', 'DRIVE', 'DROIT',
    'DROVE', 'DROWN', 'DRUGS', 'DRUNK', 'EARLY', 'EARTH', 'EIGHT', 'ELBOW', 'ELDER',
    'ELECT', 'ELITE', 'EMPTY', 'ENEMY', 'ENJOY', 'ENTER', 'ENTRY', 'EQUAL', 'EQUIP',
    'ERROR', 'EVENT', 'EVERY', 'EXACT', 'EXERT', 'EXILE', 'EXIST', 'EXPEL', 'EXTRA',
    'FAITH', 'FALSE', 'FAULT', 'FIBER', 'FIELD', 'FIERY', 'FIFTH', 'FIFTY', 'FIGHT',
    'FINAL', 'FIRST', 'FIXED', 'FLAME', 'FLASH', 'FLEET', 'FLICK', 'FLIES', 'FLING',
    'FLOAT', 'FLOCK', 'FLOOD', 'FLOOR', 'FLOUR', 'FLOWN', 'FOCUS', 'FOGGY', 'FORCE',
    'FORGE', 'FORTH', 'FORTY', 'FORUM', 'FOUND', 'FRAME', 'FRANK', 'FRAUD', 'FRESH',
    'FRIED', 'FRONT', 'FRUIT', 'FULLY', 'FUNGI', 'FUNNY', 'FURRY', 'FUZZY', 'GAINS',
    'GAMER', 'GAMES', 'GAMMA', 'GAUGE', 'GAVEL', 'GHOST', 'GIANT', 'GIDDY', 'GILLS',
    'GIVEN', 'GIVER', 'GIVES', 'GLAND', 'GLARE', 'GLASS', 'GLAZE', 'GLOBE', 'GLORY',
    'GLOSS', 'GLOVE', 'GOING', 'GRACE', 'GRADE', 'GRAFT', 'GRAIN', 'GRAND', 'GRANT',
    'GRAPE', 'GRAPH', 'GRASP', 'GRASS', 'GRATE', 'GRAVE', 'GREAT', 'GREEN', 'GREET',
    'GRIEF', 'GRILL', 'GRIME', 'GRIND', 'GROAN', 'GROOM', 'GROSS', 'GROUP', 'GROVE',
    'GROWN', 'GUARD', 'GUESS', 'GUEST', 'GUIDE', 'GUILT', 'GULLY', 'GUMMY', 'GUNKY',
    'HABIT', 'HANDS', 'HANDY', 'HAPPY', 'HARDY', 'HARSH', 'HASTE', 'HASTY', 'HATCH',
    'HAUNT', 'HAVEN', 'HAVOC', 'HEADS', 'HEARD', 'HEART', 'HEATH', 'HEAVY', 'HEDGE',
    'HEIRS', 'HELLO', 'HELPS', 'HENCE', 'HENRY', 'HERBS', 'HERON', 'HINGE', 'HIPPO',
    'HIRED', 'HOARD', 'HOBBY', 'HOLDS', 'HOLES', 'HOLLY', 'HOMES', 'HONEY', 'HONOR',
    'HOOKS', 'HOPES', 'HORNS', 'HORSE', 'HOTEL', 'HOURS', 'HOUSE', 'HUMAN', 'HUMOR',
    'HUNTS', 'HURLS', 'HURRY', 'HURTS', 'HUSKS', 'IDEAL', 'IDEAS', 'IDIOM', 'IDIOT',
    'IGLOO', 'IMAGE', 'IMPLY', 'INCUR', 'INDEX', 'INFER', 'INPUT', 'ISSUE', 'ITEMS',
    'IVORY', 'JACKS', 'JAMES', 'JAPAN', 'JEANS', 'JELLY', 'JEWEL', 'JIMMY', 'JOINS',
    'JOKER', 'JOKES', 'JOUST', 'JUDGE', 'JUICE', 'JUMBO', 'JUMPS', 'JUMPY', 'KEEPS',
    'KELLY', 'KHAKI', 'KICKS', 'KILLS', 'KINDS', 'KINGS', 'KINKS', 'KIOSK', 'KNACK',
    'KNEAD', 'KNEEL', 'KNIFE', 'KNOCK', 'KNOTS', 'KNOWN', 'KNOWS', 'LABEL', 'LABOR',
    'LACED', 'LACKS', 'LAGER', 'LAKES', 'LAMPS', 'LANCE', 'LANDS', 'LANES', 'LARGE',
    'LASER', 'LASSO', 'LASTS', 'LATCH', 'LATER', 'LATEX', 'LATHE', 'LAUGH', 'LAYER',
    'LEADS', 'LEAFS', 'LEAFY', 'LEAKS', 'LEAKY', 'LEANS', 'LEAPT', 'LEARN', 'LEASE',
    'LEAST', 'LEAVE', 'LEGAL', 'LEMON', 'LENDS', 'LEVEL', 'LEWIS', 'LIBEL', 'LICKS',
    'LIFTS', 'LIGHT', 'LIKED', 'LIKES', 'LILAC', 'LIMBS', 'LIMES', 'LIMIT', 'LINEN',
    'LINER', 'LINES', 'LINKS', 'LIONS', 'LISPS', 'LISTS', 'LITER', 'LIVES', 'LOADS',
    'LOANS', 'LOBBY', 'LOCAL', 'LOCKS', 'LODGE', 'LOFTS', 'LOFTY', 'LOGIC', 'LOGOS',
    'LOOKS', 'LOOPS', 'LOOSE', 'LORDS', 'LORES', 'LOSES', 'LOTUS', 'LOUSY', 'LOVED',
    'LOVER', 'LOVES', 'LOWER', 'LOYAL', 'LUCID', 'LUCKY', 'LUMPS', 'LUNCH', 'LUNGE',
    'LUNGS', 'LURCH', 'LURED', 'LURES', 'LURKS', 'LUSTY', 'LYMPH', 'LYNCH', 'LYRIC',
    'MACRO', 'MADAM', 'MAGIC', 'MAIDS', 'MAILS', 'MAIZE', 'MAKER', 'MAKES', 'MALES',
    'MALLS', 'MALTS', 'MAMAS', 'MAMBO', 'MANOR', 'MAPLE', 'MARCH', 'MARCO', 'MARES',
    'MARIE', 'MARKS', 'MARSH', 'MASON', 'MATCH', 'MATES', 'MATHS', 'MATTE', 'MAUVE',
    'MAYOR', 'MEALS', 'MEANS', 'MEANT', 'MEATS', 'MEATY', 'MEDAL', 'MEDIA', 'MEDIC',
    'MEETS', 'MELDS', 'MELON', 'MELTS', 'MEMOS', 'MENDS', 'MENUS', 'MERIT', 'MERRY',
    'MESSY', 'METAL', 'METER', 'METRO', 'MICRO', 'MIDST', 'MIGHT', 'MIKED', 'MIKES',
    'MILES', 'MILKS', 'MILLS', 'MINDS', 'MINED', 'MINER', 'MINES', 'MINTS', 'MINTY',
    'MINUS', 'MIRED', 'MIRES', 'MIRTH', 'MISTY', 'MITER', 'MIXED', 'MIXES', 'MIXER',
    'MOANS', 'MOATS', 'MOCKS', 'MODAL', 'MODEL', 'MODEM', 'MODES', 'MOIST', 'MOLAR',
    'MOLDS', 'MOLDY', 'MOLES', 'MOLLY', 'MONKS', 'MONTH', 'MOODS', 'MOODY', 'MOONS',
    'MOONY', 'MOOSE', 'MORAL', 'MORES', 'MORPH', 'MOSES', 'MOSSY', 'MOTHS', 'MOTIF',
    'MOTOR', 'MOTTO', 'MOULD', 'MOUND', 'MOUNT', 'MOURN', 'MOUSE', 'MOUSY', 'MOUTH',
    'MOVED', 'MOVER', 'MOVES', 'MOVIE', 'MOWED', 'MOWER', 'MUCUS', 'MUDDY', 'MULCH',
    'MULES', 'MULLS', 'MUMBO', 'MUMPS', 'MUMMY', 'MUNCH', 'MURAL', 'MURKY', 'MUSIC',
    'MUSKS', 'MUSKY', 'MUSTY', 'MYTHS', 'NAILS', 'NAMED', 'NAMES', 'NANNY', 'NASAL',
    'NASTY', 'NAVAL', 'NAVEL', 'NAZIS', 'NEAPS', 'NEARS', 'NEATS', 'NECKS', 'NEEDS',
    'NEEDY', 'NEIGH', 'NEONS', 'NERDS', 'NERDY', 'NERVE', 'NESTS', 'NETTY', 'NEVER',
    'NEWER', 'NEWLY', 'NEWTS', 'NEXUS', 'NICER', 'NICHE', 'NICKS', 'NIECE', 'NIGHT',
    'NIHIL', 'NINES', 'NINNY', 'NINTH', 'NOBLE', 'NOBLY', 'NOCKS', 'NODAL', 'NODES',
    'NOELS', 'NOISE', 'NOISY', 'NOMAD', 'NOMES', 'NONES', 'NOOKS', 'NOONS', 'NOOSE',
    'NORMS', 'NORTH', 'NOSED', 'NOSES', 'NOTCH', 'NOTED', 'NOTES', 'NOUNS', 'NOVEL',
    'NUDES', 'NULLS', 'NUMBS', 'NURSE', 'NUTTY', 'OAKEN', 'OARED', 'OASIS', 'OASTS',
    'OATHS', 'OBESE', 'OBEYS', 'OBITS', 'OCEAN', 'OCHER', 'ODDER', 'ODDLY', 'ODIUM',
    'OGLED', 'OGLER', 'OGLES', 'OGRES', 'OILED', 'OILER', 'OINKS', 'OKAYS', 'OLDEN',
    'OLDER', 'OLDIE', 'OLIVE', 'OMENS', 'OMITS', 'ONION', 'ONSET', 'OOHED', 'OOMPH',
    'OOZED', 'OOZES', 'OPALS', 'OPENS', 'OPERA', 'OPINE', 'OPTED', 'OPTIC', 'ORALS',
    'ORBIT', 'ORDER', 'ORGAN', 'ORIEL', 'ORION', 'ORMER', 'OTHER', 'OTTER', 'OUGHT',
    'OUNCE', 'OVALS', 'OVARY', 'OVENS', 'OVERS', 'OVERT', 'OVOID', 'OVULE', 'OWNED',
    'OWNER', 'OXBOW', 'OXIDE', 'OZONE', 'PACED', 'PACER', 'PACES', 'PACKS', 'PACTS',
    'PADDY', 'PAGAN', 'PAGED', 'PAGER', 'PAGES', 'PAILS', 'PAINS', 'PAINT', 'PAIRS',
    'PALMS', 'PALSY', 'PANDA', 'PANED', 'PANES', 'PANGS', 'PANIC', 'PANSY', 'PANTY',
    'PAPAL', 'PAPER', 'PAPPY', 'PARCH', 'PARED', 'PARES', 'PARIS', 'PARKS', 'PARSE',
    'PARTY', 'PASSE', 'PASTA', 'PASTE', 'PASTY', 'PATCH', 'PATED', 'PATEN', 'PATES',
    'PATIO', 'PATSY', 'PATTY', 'PAUSE', 'PAVED', 'PAVES', 'PAWED', 'PAXES', 'PEACE',
    'PEACH', 'PEAKS', 'PEAKY', 'PEARL', 'PEARS', 'PEASE', 'PEATS', 'PEATY', 'PECKS',
    'PEDAL', 'PEEKS', 'PEELS', 'PEERS', 'PENAL', 'PENCE', 'PENNY', 'PEONS', 'PEPPY',
    'PERCH', 'PERDU', 'PERIL', 'PERKS', 'PERMS', 'PERRY', 'PESKY', 'PESTO', 'PETAL',
    'PETER', 'PETIT', 'PETTY', 'PHASE', 'PHIAL', 'PHONE', 'PHONY', 'PHOTO', 'PIANO',
    'PICAS', 'PICKS', 'PICKY', 'PIECE', 'PIETY', 'PIGGY', 'PIKES', 'PILED', 'PILES',
    'PILLS', 'PILOT', 'PIMPS', 'PINCH', 'PINED', 'PINES', 'PINEY', 'PINGS', 'PINKO',
    'PINKS', 'PINKY', 'PINTS', 'PINUP', 'PIOUS', 'PIPED', 'PIPES', 'PIQUE', 'PITCH',
    'PITHY', 'PIVOT', 'PIZZA', 'PLACE', 'PLAID', 'PLAIN', 'PLAIT', 'PLANK', 'PLANS',
    'PLANT', 'PLATE', 'PLAYS', 'PLAZA', 'PLEAD', 'PLEAS', 'PLEAT', 'PLEBE', 'PLIED',
    'PLIER', 'PLIES', 'PLIGHT', 'PLODS', 'PLONK', 'PLOPS', 'PLOTS', 'PLOUGH', 'PLOW',
    'PLOWS', 'PLOYS', 'PLUCK', 'PLUGS', 'PLUMB', 'PLUME', 'PLUMP', 'PLUMS', 'PLUNG',
    'PLUNK', 'PLUSH', 'POACH', 'POCKS', 'PODGY', 'POEMS', 'POESY', 'POETS', 'POINT',
    'POISE', 'POKER', 'POLAR', 'POLED', 'POLES', 'POLIO', 'POLKA', 'POLLS', 'POLYP',
    'POMPS', 'PONDS', 'PONES', 'PONGS', 'POOCH', 'POOLS', 'POOPS', 'POPPY', 'PORCH',
    'PORED', 'PORES', 'PORGY', 'PORKS', 'PORKY', 'PORTS', 'POSED', 'POSER', 'POSES',
    'POSIT', 'POSSE', 'POSTS', 'POTTY', 'POUCH', 'POUND', 'POURS', 'POUTS', 'POWER',
    'POXES', 'PRAMS', 'PRANK', 'PRATE', 'PRATS', 'PRAWN', 'PRAYS', 'PREEN', 'PREPS',
    'PRESS', 'PREYS', 'PRICE', 'PRICK', 'PRIDE', 'PRIED', 'PRIER', 'PRIES', 'PRIME',
    'PRIMO', 'PRIMS', 'PRISE', 'PRISM', 'PRIVY', 'PRIZE', 'PROBE', 'PRODS', 'PRONE',
    'PRONG', 'PROOF', 'PROPS', 'PROSE', 'PROUD', 'PROVE', 'PROWL', 'PROWS', 'PRUDE',
    'PRUNE', 'PSALM', 'PSEUD', 'PSYCH', 'PUBIC', 'PUCKS', 'PUDGY', 'PUFFS', 'PUFFY',
    'PUFIN', 'PULLS', 'PULPS', 'PULPY', 'PULSE', 'PUMAS', 'PUMPS', 'PUNCH', 'PUNKS',
    'PUNNY', 'PUNTS', 'PUPAE', 'PUPAL', 'PUPIL', 'PUPPY', 'PURGE', 'PURIM', 'PURRS',
    'PURSE', 'PURSY', 'PUSSY', 'PUTID', 'PUTTS', 'PUTTY', 'PYGMY', 'PYLON', 'PYRES',
    'QUACK', 'QUAFF', 'QUAIL', 'QUAKE', 'QUALM', 'QUANT', 'QUARK', 'QUART', 'QUASH',
    'QUASI', 'QUEEN', 'QUEER', 'QUELL', 'QUERY', 'QUEST', 'QUEUE', 'QUICK', 'QUIET',
    'QUIFF', 'QUILL', 'QUILT', 'QUIPS', 'QUIRK', 'QUITE', 'QUITS', 'QUIVER', 'QUOTA',
    'QUOTE', 'RABBI', 'RABID', 'RACED', 'RACER', 'RACES', 'RACKS', 'RADAR', 'RADII',
    'RADIO', 'RADIX', 'RADON', 'RAFFS', 'RAFTS', 'RAGAS', 'RAGES', 'RAIDS', 'RAILS',
    'RAINS', 'RAINY', 'RAISE', 'RAKED', 'RAKER', 'RAKES', 'RALLY', 'RALPH', 'RAMPS',
    'RANCH', 'RANDS', 'RANDY', 'RANGE', 'RANGY', 'RANKS', 'RANTS', 'RAPED', 'RAPES',
    'RAPID', 'RARER', 'RARES', 'RASED', 'RASER', 'RASES', 'RASPS', 'RASPY', 'RATES',
    'RATIO', 'RATTY', 'RAVED', 'RAVEL', 'RAVEN', 'RAVER', 'RAVES', 'RAWER', 'RAYED',
    'RAYON', 'RAZED', 'RAZER', 'RAZES', 'RAZOR', 'REACH', 'REACT', 'READS', 'READY',
    'REALM', 'REALS', 'REAMS', 'REAMY', 'REAPS', 'REARS', 'REARM', 'REBEL', 'REBUT',
    'RECAP', 'RECCE', 'RECKS', 'RECON', 'RECTO', 'RECUR', 'REDAN', 'REDID', 'REDOS',
    'REDYE', 'REEDY', 'REELS', 'REEST', 'REFER', 'REFIT', 'REFIX', 'REFRY', 'REGAL',
    'REGES', 'REIGN', 'REINS', 'REJIG', 'RELAX', 'RELAY', 'RELET', 'RELIC', 'RELINE',
    'RELIT', 'REMAP', 'REMIX', 'RENAL', 'RENDS', 'RENEW', 'REPAY', 'REPEL', 'REPOT',
    'REPRO', 'RERAN', 'RERIG', 'RERUN', 'RESAY', 'RESET', 'RESIN', 'RESIT', 'RESOW',
    'RESTS', 'RETCH', 'RETRO', 'REUSE', 'REVEL', 'REVUE', 'REWAX', 'REWIN', 'REWED',
    'RHEAS', 'RHINO', 'RHOMB', 'RHYME', 'RIATA', 'RICER', 'RICES', 'RIDER', 'RIDES',
    'RIDGE', 'RIDGY', 'RIDS', 'RIELS', 'RIEMS', 'RIFED', 'RIFER', 'RIFES', 'RIFFS',
    'RIFTS', 'RIGHT', 'RIGID', 'RIGOR', 'RIKED', 'RIKER', 'RIKES', 'RILED', 'RILES',
    'RILEY', 'RILLE', 'RILLS', 'RIMAE', 'RIMED', 'RIMER', 'RIMES', 'RIMEY', 'RIMLY',
    'RINDS', 'RINDY', 'RINGS', 'RINKS', 'RINSE', 'RIOTS', 'RIPED', 'RIPEN', 'RIPER',
    'RIPES', 'RISEN', 'RISER', 'RISES', 'RISKS', 'RISKY', 'RITES', 'RITZY', 'RIVAL',
    'RIVER', 'RIVET', 'ROACH', 'ROADS', 'ROAMS', 'ROANS', 'ROARS', 'ROAST', 'ROBED',
    'ROBES', 'ROBIN', 'ROBOT', 'ROCKS', 'ROCKY', 'RODEO', 'RODES', 'ROGER', 'ROGUE',
    'ROILS', 'ROILY', 'ROLES', 'ROLLS', 'ROMAN', 'ROMEO', 'ROMPS', 'ROOFS', 'ROOKS',
    'ROOKY', 'ROOMS', 'ROOMY', 'ROOST', 'ROOTS', 'ROOTY', 'ROPED', 'ROPER', 'ROPES',
    'ROSES', 'ROSET', 'ROSIN', 'ROTAS', 'ROTED', 'ROTEN', 'ROTER', 'ROTES', 'ROTIS',
    'ROTOR', 'ROTOS', 'ROTTE', 'ROTTY', 'ROUGE', 'ROUGH', 'ROUND', 'ROUPS', 'ROUPY',
    'ROUSE', 'ROUST', 'ROUTE', 'ROUTH', 'ROUTS', 'ROVED', 'ROVER', 'ROVES', 'ROWAN',
    'ROWED', 'ROWEL', 'ROWEN', 'ROWER', 'ROYAL', 'ROYST', 'ROZED', 'ROZEL', 'ROZEN',
    'ROZER', 'ROZES', 'RUBAI', 'RUBAS', 'RUBBY', 'RUBED', 'RUBEL', 'RUBER', 'RUBES',
    'RUBEY', 'RUBIN', 'RUBIS', 'RUBOR', 'RUBUS', 'RUCHE', 'RUCKS', 'RUDDY', 'RUDEL',
    'RUDER', 'RUDES', 'RUDIE', 'RUDIN', 'RUDIS', 'RUDRA', 'RUFFE', 'RUFFS', 'RUFIY',
    'RUGAE', 'RUGAL', 'RUGAM', 'RUGAT', 'RUGBY', 'RUGED', 'RUGEL', 'RUGES', 'RUGGA',
    'RUGGED', 'RUGGY', 'RUGLA', 'RUGOL', 'RUGON', 'RUGOS', 'RUGUM', 'RUGUS', 'RUGUT',
    'RUHED', 'RUHES', 'RUHGE', 'RUHIL', 'RUHIM', 'RUHIS', 'RUHNO', 'RUHNU', 'RUHSO',
    'RUIBA', 'RUICH', 'RUIDE', 'RUIDE', 'RUIDY', 'RUIER', 'RUIFF', 'RUIGA', 'RUIGE',
    'RUIGS', 'RUIHE', 'RUIHO', 'RUIHR', 'RUIJA', 'RUIJE', 'RUIJO', 'RUIJA', 'RUIJK',
    'RUINS', 'RUINY', 'RUIRA', 'RUIRE', 'RUIRG', 'RUIRL', 'RUIRS', 'RUIRT', 'RUIRY',
    'RUISA', 'RUISE', 'RUISH', 'RUISN', 'RUISO', 'RUISS', 'RUIST', 'RUISY', 'RUITA',
    'RUITI', 'RUITO', 'RUITY', 'RUIVA', 'RUIVE', 'RUIVI', 'RUIVO', 'RUIVU', 'RUIYA',
    'RUIYE', 'RUIYI', 'RUIYO', 'RUIYU', 'RUIZA', 'RUIZE', 'RUIZI', 'RUIZO', 'RUIZU'
];

const VALID_WORDS = new Set(WORD_LIST);

let secretWord = '';
let guesses = [];
let currentGuess = '';
let gameOver = false;
let won = false;

const gameBoard = document.getElementById('gameBoard');
const keyboard = document.getElementById('keyboard');
const message = document.getElementById('message');
const stats = document.getElementById('stats');
const buttonGroup = document.getElementById('buttonGroup');

function init() {
    secretWord = WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)];
    guesses = [];
    currentGuess = '';
    gameOver = false;
    won = false;
    message.textContent = '';
    message.className = 'message';
    stats.classList.remove('show');
    renderBoard();
    renderKeyboard();
    renderButtons();
}

function renderBoard() {
    gameBoard.innerHTML = '';
    for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 5; j++) {
            const tile = document.createElement('div');
            tile.className = 'tile';
            const guessIndex = guesses[i];
            if (guessIndex) {
                const letter = guessIndex[j];
                tile.textContent = letter;
                tile.classList.add('filled');
                const status = getLetterStatus(letter, j, guessIndex);
                if (status) {
                    setTimeout(() => {
                        tile.classList.add('flip');
                        setTimeout(() => {
                            tile.classList.add(status);
                        }, 300);
                    }, j * 100);
                }
            } else if (i === guesses.length) {
                const letter = currentGuess[j];
                if (letter) {
                    tile.textContent = letter;
                    tile.classList.add('filled');
                }
            }
            gameBoard.appendChild(tile);
        }
    }
}

function getLetterStatus(letter, position, guess) {
    if (secretWord[position] === letter) return 'correct';
    if (secretWord.includes(letter)) return 'present';
    return 'absent';
}

function renderKeyboard() {
    keyboard.innerHTML = '';
    const alphabet = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];
    const rows = [
        alphabet.slice(0, 9),
        alphabet.slice(9, 18),
        ['Enter', ...alphabet.slice(18), 'Backspace']
    ];

    rows.forEach(row => {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'keyboard-row';
        row.forEach(key => {
            const button = document.createElement('button');
            button.className = 'key';
            if (key === 'Enter' || key === 'Backspace') {
                button.classList.add('big');
            }
            button.textContent = key;
            button.disabled = gameOver;

            // Add letter status
            for (let guess of guesses) {
                for (let i = 0; i < guess.length; i++) {
                    if (guess[i] === key) {
                        const status = getLetterStatus(key, i, guess);
                        button.className = `key ${status}`;
                        break;
                    }
                }
            }

            button.addEventListener('click', () => handleKeyClick(key));
            rowDiv.appendChild(button);
        });
        keyboard.appendChild(rowDiv);
    });
}

function renderButtons() {
    buttonGroup.innerHTML = '';
    const resetBtn = document.createElement('button');
    resetBtn.className = 'reset';
    resetBtn.textContent = 'New Game';
    resetBtn.addEventListener('click', init);
    buttonGroup.appendChild(resetBtn);
}

function handleKeyClick(key) {
    if (gameOver) return;

    if (key === 'Backspace') {
        currentGuess = currentGuess.slice(0, -1);
        renderBoard();
    } else if (key === 'Enter') {
        if (currentGuess.length === 5) {
            if (!VALID_WORDS.has(currentGuess)) {
                message.textContent = 'Not in word list';
                message.classList.add('error');
                setTimeout(() => message.classList.remove('error'), 600);
                return;
            }
            guesses.push(currentGuess);
            currentGuess = '';

            if (guesses[guesses.length - 1] === secretWord) {
                won = true;
                gameOver = true;
                message.textContent = `You won in ${guesses.length} guess${guesses.length > 1 ? 'es' : ''}!`;
                message.classList.add('win');
                stats.classList.add('show');
                document.getElementById('statGuesses').textContent = guesses.length;
            } else if (guesses.length === 6) {
                gameOver = true;
                message.textContent = `Game Over! The word was ${secretWord}`;
                message.classList.add('lose');
                stats.classList.add('show');
                document.getElementById('statGuesses').textContent = '—';
            }

            renderBoard();
            renderKeyboard();
        }
    } else if (currentGuess.length < 5) {
        currentGuess += key;
        renderBoard();
    }
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    const key = e.key.toUpperCase();
    if (/^[A-Z]$/.test(key)) {
        handleKeyClick(key);
    } else if (key === 'ENTER') {
        handleKeyClick('Enter');
    } else if (key === 'BACKSPACE') {
        handleKeyClick('Backspace');
    }
});

init();
