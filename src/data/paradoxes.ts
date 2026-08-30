export interface Choice {
  text: string;
  correct?: boolean;
  feedback: string;
}

export interface Paradox {
  glyph: string;
  title: string;
  source: string;
  koan: string;
  ask: string;
  choices: Choice[];
  hint: string;
  concept: {
    name: string;
    term: string;
    body: string;
  };
}

export const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"] as const;

export const PARADOXES: Paradox[] = [
  {
    glyph: "無",
    title: "Joshu's Dog",
    source: "Mumonkan, Case 1",
    koan: "A monk asked Master Joshu: “Does a dog have buddha-nature, or not?” Joshu answered: “Mu.”",
    ask: "What did Joshu hand the monk?",
    choices: [
      {
        text: "“No” — a dog lacks what a monk can earn.",
        feedback:
          "You turned Mu into a verdict. Joshu refused to grade the universe — a bare “no” leaves the question standing.",
      },
      {
        text: "“Yes” — all beings are already awake.",
        feedback:
          "A comfortable yes still answers the question. Mu is not an answer at all; it is a wall to break your nose on.",
      },
      {
        text: "Mu — a blade that cuts the question itself.",
        correct: true,
        feedback:
          "Yes and no are both fences, and Mu tears down both — including the fence that says “Mu means neither.”",
      },
    ],
    hint: "Don't ask what Mu means. Ask what Mu is doing to your question.",
    concept: {
      name: "Non-Duality",
      term: "ADVAYA · NOT-TWO",
      body: "Buddha-nature is not a possession some hold and others lack. Before you split the world into “has” and “has not,” there is Mu. The first link of the chain teaches that truth is not found on either side of a question — it appears where the question stops.",
    },
  },
  {
    glyph: "手",
    title: "The Sound of One Hand",
    source: "Hakuin Ekaku",
    koan: "Hakuin held up a single hand: “You know the sound of two hands clapping. Now — show me the sound of one.”",
    ask: "Where is the sound of one hand?",
    choices: [
      {
        text: "In silence — one hand makes no sound at all.",
        feedback:
          "Silence is still defined by the sound it is missing. You kept the very split the koan was cutting.",
      },
      {
        text: "Before the clap — where hand and ear were never two.",
        correct: true,
        feedback:
          "A clap needs two hands; waking up needs no split. The sound was never “out there” waiting to be found.",
      },
      {
        text: "Only an awakened master can hear it.",
        feedback:
          "You rented Hakuin your ears. He was pointing at yours — the listening that was here before any hand.",
      },
    ],
    hint: "Stop hunting for a sound. Look at the one who is hunting.",
    concept: {
      name: "Original Face",
      term: "HONRAI NO MENMOKU",
      body: "The paradox works because we assume sound lives on one side and hearing on the other. One hand clapping is the moment that seam disappears — not a sound to be discovered, but a division to be seen through. What hears the koan was never split from it.",
    },
  },
  {
    glyph: "車",
    title: "The Chariot of King Milinda",
    source: "Milindapañha",
    koan: "Is the chariot the axle? The wheels? The yoke? Nagasena said no to each. “Then,” said the king, “the chariot is nothing?” Nagasena said no to that too.",
    ask: "What did Nagasena show the king?",
    choices: [
      {
        text: "Chariots are illusions — nothing exists at all.",
        feedback:
          "Nagasena said “no” twice: once to the chariot as a solid thing, once to its nothingness. You kept only the first no.",
      },
      {
        text: "A soul rides the body the way a driver rides a chariot.",
        feedback:
          "That was the king's hope, not the monk's teaching. Nagasena turned the question inward — and found the same chariot problem.",
      },
      {
        text: "A name for parts in a pattern — and so, he said, is “you.”",
        correct: true,
        feedback:
          "The chariot is real as a working pattern and empty as a separate self. Nagasena smiled: so is every “I” that has ever spoken.",
      },
    ],
    hint: "Point at the chariot. Now point at the one who is pointing.",
    concept: {
      name: "No-Self",
      term: "ANATTĀ",
      body: "Neither a hidden essence nor a pure nothing: a self, like a chariot, is a pattern of parts assembled in dependence — wheels of body, axle of breath, yoke of memory. Nothing inside is driving. The chariot still rolls; the person still acts, loves, and awakens — without a driver to be found.",
    },
  },
  {
    glyph: "焰",
    title: "The Lamp That Lights a Lamp",
    source: "Milindapañha",
    koan: "One lamp lights a second; the second lights a third. Milinda asked: as the flame crosses from wick to wick — is it the same flame, or another?",
    ask: "Does the flame continue, or end?",
    choices: [
      {
        text: "The same flame — something crosses the gap.",
        feedback:
          "Nothing crosses the gap, yet the next wick still catches. “The same” requires a traveler; look — none ever left.",
      },
      {
        text: "Neither the same nor other — a pattern continues without a traveler.",
        correct: true,
        feedback:
          "Your cells are replaced; your name persists. Neither a stone nor a ghost — a river keeps flowing without keeping any water.",
      },
      {
        text: "A different flame — the first is utterly gone.",
        feedback:
          "Then causality itself collapses: the second flame was lit by the first, not by nothing. Total ending is another kind of clinging.",
      },
    ],
    hint: "A river keeps its name. It never keeps its water.",
    concept: {
      name: "Impermanence",
      term: "ANICCA",
      body: "Buddhism's answer to death and to memory: no eternal soul passes on, and no one is annihilated. Causality without a carrier — a melody that continues while no single note endures. The flame is a shape the burning takes, moment to moment.",
    },
  },
  {
    glyph: "月",
    title: "The Finger and the Moon",
    source: "Śūraṅgama Sūtra",
    koan: "“My teachings,” said the Buddha, “are a finger pointing at the moon. Woe to the one who mistakes the finger for the moon.”",
    ask: "What is to be done with the finger?",
    choices: [
      {
        text: "Polish it — perfect the teachings until they shine.",
        feedback:
          "A polished finger is still a finger. You memorized the map, framed it, and never left home.",
      },
      {
        text: "Cut it off — words are worthless, discard everything.",
        feedback:
          "Destroying the finger in a rage is still obsession with the finger. Anti-clinging is clinging with a frown.",
      },
      {
        text: "Follow where it points — then let the finger fall.",
        correct: true,
        feedback:
          "The raft is honored by being used, and perfected by being left at the shore. The teaching works only while it can be dropped.",
      },
    ],
    hint: "A raft is carried on water. You do not carry it over land.",
    concept: {
      name: "Skillful Means",
      term: "UPĀYA",
      body: "Every Buddhist teaching — including this app — is provisional. The paradox guards against the deepest trap of all: an awakening that clings to awakening. The finger is priceless exactly as long as you are willing to release it.",
    },
  },
  {
    glyph: "門",
    title: "The Gateless Gate",
    source: "Mumonkan, preface",
    koan: "Mumon titled his collection “The Gateless Gate”: it has no door, no walls, no lock — and still, almost no one passes through.",
    ask: "Why can almost no one enter a gate that isn't there?",
    choices: [
      {
        text: "Only the worthy are permitted through.",
        feedback:
          "A gateless gate checks no credentials. It is you who keeps checking — worthiness is the wall.",
      },
      {
        text: "There is no one outside to enter — the seeker is what is sought.",
        correct: true,
        feedback:
          "The gate stands only where you stand. Passing through is noticing you never stood outside — and never could.",
      },
      {
        text: "Nothing waits on the other side.",
        feedback:
          "“Nothing on the other side” is still another side. The gateless gate eats both sides at once.",
      },
    ],
    hint: "The gate is exactly where you are standing. Who wants in?",
    concept: {
      name: "Already Here",
      term: "SATORI",
      body: "Zen's most vertiginous paradox: practice does not purchase awakening, because there is no one standing outside who could walk in. The gate is a mirror. “Passing through” is the instant the seeker recognizes itself as the sought.",
    },
  },
  {
    glyph: "空",
    title: "The Empty Chain",
    source: "Nāgārjuna",
    koan: "You have forged six links — Mu, hand, chariot, flame, finger, gate. Each was true; each, gripped too tightly, becomes a fetter. Now answer: what holds this chain together?",
    ask: "What holds the chain together?",
    choices: [
      {
        text: "Each link holds the next — cause and effect, all the way down.",
        feedback:
          "True — and still a view. Dependent origination is also a finger. Now: what about the hand that holds it?",
      },
      {
        text: "Nothing holds it — and that nothing must also be set down.",
        correct: true,
        feedback:
          "The last link is the emptiness of emptiness itself. Even “nothing holds it” is a link. Set it down — then set down the one who set it down.",
      },
      {
        text: "The mind forges and holds the chain.",
        feedback:
          "Then who holds the mind? You traded a long chain for a short one and called the weight insight.",
      },
    ],
    hint: "Even “emptiness” is a box. The final teaching is the one let go.",
    concept: {
      name: "Emptiness of Emptiness",
      term: "ŚŪNYATĀ",
      body: "The final paradox empties emptiness itself. Every insight on this path — “no self,” “all is empty,” even “Mu” — is medicine, and medicine taken forever becomes poison. The chain is complete only when it falls away. What remains cannot be linked, and cannot be lost.",
    },
  },
];
