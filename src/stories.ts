export type StoryQuestion = {
  prompt: string
  // Zero-based sentence indices in the reading text. Evidence can span separate sentences.
  evidence: number[]
  note?: string
}

export type Story = {
  id: 'paper' | 'forest' | 'mushrooms' | 'window'
  title: string
  sentences: string[]
  // Keep the submission separately only when the reading text needed cleanup.
  original?: string
  questions: StoryQuestion[]
}

// Titles are navigation labels. The passages and questions are from the supplied material.
export const stories: Story[] = [
  {
    id: 'paper',
    title: 'Paper birds',
    original: 'I was walking on a street I didn’t know. The ground was soft, like water. Paper birds were flying around me, and their my hands dirty . I was trying to remember where I was going, but I couldn’t. My hands were dirty  my hands dirty. A house was slowly turning around me, and people inside were writing on the walls. I was watching it get smaller, and then I woke up. Or maybe I was still dreaming.',
    sentences: [
      'I was walking on a street I didn’t know.',
      'The ground was soft, like water.',
      'Paper birds were flying around me.',
      'I was trying to remember where I was going, but I couldn’t.',
      'My hands were dirty.',
      'A house was slowly turning around me, and people inside were writing on the walls.',
      'I was watching it get smaller, and then I woke up.',
      'Or maybe I was still dreaming.',
    ],
    questions: [
      { prompt: 'Where was the person walking, and what was unusual about the ground?', evidence: [0, 1] },
      {
        prompt: 'What was flying around the person, and what happened to their hands?',
        evidence: [2, 4],
        note: 'В тексте сказано, что руки были грязными. Как они испачкались, из исходной фразы неясно.',
      },
      {
        prompt: 'Why did the person forget where they were going?',
        evidence: [3],
        note: 'Причина в рассказе не указана. Можно так и ответить.',
      },
      { prompt: 'What was happening to the house, and what were the people inside doing?', evidence: [5, 6] },
      {
        prompt: 'What happened in the end? Did the person wake up or was it still a dream?',
        evidence: [6, 7],
        note: 'Финал остаётся открытым. Обрати внимание на последнее предложение.',
      },
    ],
  },
  {
    id: 'forest',
    title: 'A dark forest',
    sentences: [
      'I was walking in a dark forest.',
      'The trees were big.',
      'I saw a small house.',
      'A black dog was barking near the door.',
      'I was scared, but I went in.',
      'I saw an old book on the table.',
      'I was reading the book.',
      'Then the lights went off.',
      'Everything was gone and I woke up.',
    ],
    questions: [
      { prompt: 'Was the forest dark?', evidence: [0] },
      { prompt: 'Were the trees big?', evidence: [1] },
      { prompt: 'What did he see?', evidence: [2] },
      { prompt: 'Was the dog black?', evidence: [3] },
      { prompt: 'What was the dog doing?', evidence: [3] },
      { prompt: 'Was he scared?', evidence: [4] },
      { prompt: 'Did he go inside?', evidence: [4] },
      { prompt: 'Was there a book on the table?', evidence: [5] },
      { prompt: 'Did the lights go off?', evidence: [7] },
      { prompt: 'Did he wake up?', evidence: [8] },
    ],
  },
  {
    id: 'mushrooms',
    title: 'Picking mushrooms',
    sentences: [
      'I was walking through the forest when I saw Mussolini picking mushrooms with his friend.',
      'I said hello to Mussolini, but for some reason he got angry, and we ended up getting into a fight.',
    ],
    questions: [],
  },
  {
    id: 'window',
    title: 'A bird in the room',
    original: 'Yesterday I woke up early and opened the window. The sun was shining, I took a book and started reading while I was reading, a bird flew into the room.',
    sentences: [
      'Yesterday I woke up early and opened the window.',
      'The sun was shining.',
      'I took a book and started reading.',
      'While I was reading, a bird flew into the room.',
    ],
    questions: [
      { prompt: 'When did I wake up?', evidence: [0] },
      { prompt: 'What happened while I was reading?', evidence: [3] },
    ],
  },
]
