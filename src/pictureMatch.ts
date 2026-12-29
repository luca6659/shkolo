import objects from './assets/picture-match/objects.jpg'
import scenes from './assets/picture-match/scenes.jpg'

export type PictureCard = {
  sheet: string
  tile: number
  word: string
  alt: string
  description: string
  original?: string
}

// Captions from the 23 Dec screenshots. If no edit was needed, description is the original.
// Each sheet is 4 × 3, numbered from zero. Awaiting text: objects[8] kiwi,
// scenes[7] road and scenes[6] storm. Keep these out of both views until supplied.
export const pictureRounds: PictureCard[][] = [
  [
    {
      sheet: scenes, tile: 0, word: 'panda', alt: 'Панда',
      original: 'This is a It is a big black and white bear It has black ears and black patches around its eyes It lives in China and likes to eat bamboo',
      description: 'It is a big black and white bear. It has black ears and black patches around its eyes. It lives in China and likes to eat bamboo.',
    },
    {
      sheet: scenes, tile: 4, word: 'deer', alt: 'Олень',
      original: 'It’s animal,there are horns,brown,there are hooves',
      description: 'It’s a brown animal with antlers and hooves.',
    },
    {
      sheet: scenes, tile: 1, word: 'Santa Claus', alt: 'Санта-Клаус',
      original: 'a kind funny old man he has a white beard and a red suit he lives in the north and brings gifts to children at christmas he flies in a sleigh with reindeer and says ho ho ho',
      description: 'He is a kind, funny old man. He has a white beard and a red suit. He lives in the north and brings gifts to children at Christmas. He flies in a sleigh with reindeer and says “Ho, ho, ho!”',
    },
  ],
  [
    {
      sheet: objects, tile: 2, word: 'doughnut', alt: 'Розовый пончик',
      original: 'Sweet,round,pink,children love this',
      description: 'It’s sweet, round and pink. Children love it.',
    },
    {
      sheet: scenes, tile: 3, word: 'muffin', alt: 'Маффин',
      original: 'This is a It is a small sweet cake in a paper cup It has a golden top and people eat it for breakfast or with tea',
      description: 'It is a small, sweet cake in a paper cup. It has a golden top and people eat it for breakfast or with tea.',
    },
    {
      sheet: scenes, tile: 8, word: 'hot chocolate', alt: 'Горячий шоколад',
      description: 'A warm sweet brown drink with soft white pieces on top.',
    },
  ],
  [
    {
      sheet: objects, tile: 10, word: 'tulip', alt: 'Тюльпан',
      description: 'A bright pink spring flower with a tall green stem.',
    },
    {
      sheet: objects, tile: 11, word: 'orange', alt: 'Апельсин',
      description: 'A round juicy citrus fruit with a bright skin.',
    },
    {
      sheet: objects, tile: 3, word: 'coconut', alt: 'Кокос',
      original: 'Tropic fruit, hard to open,brown outside, white milk inside',
      description: 'A tropical fruit that is hard to open. It’s brown on the outside and white on the inside.',
    },
  ],
  [
    {
      sheet: objects, tile: 0, word: 'pumpkin', alt: 'Тыква',
      original: 'They buy this things for Halloween, it’s vegetable,it’s orange ,it’s big',
      description: 'People buy this for Halloween. It’s a big orange vegetable.',
    },
    {
      sheet: scenes, tile: 5, word: 'onion', alt: 'Красный лук',
      original: 'People cry when they eat this, purple, they add to the food',
      description: 'People cry when they eat this. It’s purple and they add it to food.',
    },
    {
      sheet: scenes, tile: 10, word: 'train station', alt: 'Железнодорожная станция',
      description: 'A place with platforms where long vehicles on rails arrive and leave.',
    },
  ],
  [
    {
      sheet: scenes, tile: 9, word: 'book', alt: 'Книга',
      description: 'Something with many pages that people read.',
    },
    {
      sheet: objects, tile: 5, word: 'pencil', alt: 'Карандаш',
      original: 'One can draw with this\nDraws in black\nIt is long yellow\nin the Pencil case',
      description: 'You can draw with this. It draws in black. It is long and yellow. You keep it in a pencil case.',
    },
    {
      sheet: scenes, tile: 11, word: 'markers', alt: 'Фломастеры',
      original: 'One paint this those\nRainbow colour (it many)',
      description: 'You can draw with these. They come in all the colours of the rainbow.',
    },
  ],
  [
    {
      sheet: objects, tile: 6, word: 'bread', alt: 'Хлеб',
      original: 'White food\nIt’s In a sandwich, hot dog, breakfast.\nChildren like to eat this\nSquare',
      description: 'It’s white and can be square. You eat it in a sandwich, with a hot dog or for breakfast. Children like to eat it.',
    },
    {
      sheet: objects, tile: 1, word: 'pizza', alt: 'Пицца',
      original: 'is a round food made of dough. It has cheese, red tomatoes, and green leaves on top. It is on a wooden board, and one slice is already cut. Pizza is very tasty!',
      description: 'It is a round food made of dough. It has cheese, red tomatoes, and green leaves on top. It is on a wooden board, and one slice is already cut.',
    },
    {
      sheet: objects, tile: 7, word: 'hot dog', alt: 'Хот-дог',
      original: 'Fast food\nHot\nMeat-sausage and bread\nLong\nKetchup on it',
      description: 'It’s fast food. It’s a long, hot sausage in bread with ketchup on it.',
    },
  ],
  [
    {
      sheet: objects, tile: 4, word: 'cowboy hat', alt: 'Ковбойская шляпа',
      original: 'brown\nCowboys wear it on their heads\nBig',
      description: 'It’s big and brown. Cowboys wear it on their heads.',
    },
    {
      sheet: objects, tile: 9, word: 'scrunchie', alt: 'Резинка для волос',
      description: 'A soft round band that holds hair in a ponytail.',
    },
    {
      sheet: scenes, tile: 2, word: 'dentist', alt: 'Стоматолог',
      original: 'He is a He is standing in a white coat and smiling with his arms crossed He works in an office with a blue chair a lamp and a tooth X ray on the screen He helps people fix their teeth',
      description: 'He is standing in a white coat and smiling with his arms crossed. He works in an office with a blue chair and a lamp. He helps people fix their teeth.',
    },
  ],
]
