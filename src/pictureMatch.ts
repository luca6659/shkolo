import objects from './assets/picture-match/objects.jpg'
import scenes from './assets/picture-match/scenes.jpg'

export type PictureCard = {
  sheet: string
  tile: number
  word: string
  alt: string
  description: string
}

// Tiles are numbered left to right, starting at zero, on each 4 × 3 sheet.
export const pictureRounds: PictureCard[][] = [
  [
    { sheet: scenes, tile: 0, word: 'panda', alt: 'Панда', description: 'This black and white bear lives in China. It has black patches around its eyes and loves bamboo.' },
    { sheet: scenes, tile: 4, word: 'deer', alt: 'Олень', description: 'This brown animal has long legs, hooves and a large pair of antlers.' },
    { sheet: scenes, tile: 1, word: 'Santa Claus', alt: 'Санта-Клаус', description: 'He has a white beard and a red suit. Reindeer pull his sleigh when he brings children Christmas gifts.' },
  ],
  [
    { sheet: objects, tile: 2, word: 'doughnut', alt: 'Розовый пончик', description: 'It is sweet and round, with a hole in the middle and pink icing on top.' },
    { sheet: scenes, tile: 3, word: 'muffin', alt: 'Маффин', description: 'This small cake has a golden top and comes in a paper cup. You can have it for breakfast or with tea.' },
    { sheet: scenes, tile: 8, word: 'hot chocolate', alt: 'Горячий шоколад', description: 'This warm, sweet brown drink has little white marshmallows floating on top.' },
  ],
  [
    { sheet: objects, tile: 3, word: 'coconut', alt: 'Кокос', description: 'This tropical fruit is hard to open. It has a brown shell, white flesh and water inside.' },
    { sheet: objects, tile: 11, word: 'orange', alt: 'Апельсин', description: 'This round, juicy citrus fruit has a bright skin. You can squeeze it to make juice.' },
    { sheet: objects, tile: 8, word: 'kiwi', alt: 'Киви', description: 'This fruit has fuzzy brown skin. Cut it open and you will see green flesh and tiny black seeds.' },
  ],
  [
    { sheet: objects, tile: 0, word: 'pumpkin', alt: 'Тыква', description: 'It is big, round and orange. People often carve a face into it for Halloween.' },
    { sheet: scenes, tile: 5, word: 'onion', alt: 'Красный лук', description: 'This purple vegetable has many layers. Cutting it can make you cry.' },
    { sheet: objects, tile: 10, word: 'tulip', alt: 'Тюльпан', description: 'This bright pink spring flower grows on a tall green stem.' },
  ],
  [
    { sheet: scenes, tile: 9, word: 'book', alt: 'Книга', description: 'It has a cover and lots of pages. You can read a story in it.' },
    { sheet: objects, tile: 5, word: 'pencil', alt: 'Карандаш', description: 'It is long and yellow and makes dark lines. You can rub them out with an eraser.' },
    { sheet: scenes, tile: 11, word: 'markers', alt: 'Фломастеры', description: 'They come in all the colours of the rainbow. Take the caps off to draw with them.' },
  ],
  [
    { sheet: scenes, tile: 10, word: 'train station', alt: 'Железнодорожная станция', description: 'People wait on platforms here. Long vehicles arrive and leave on rails.' },
    { sheet: scenes, tile: 7, word: 'road', alt: 'Дорога', description: 'Cars drive along it. Two yellow lines run down the middle, all the way to the horizon.' },
    { sheet: scenes, tile: 6, word: 'storm', alt: 'Шторм', description: 'Heavy rain is falling and the wind is so strong that the palm trees are bending.' },
  ],
  [
    { sheet: objects, tile: 6, word: 'bread', alt: 'Хлеб', description: 'You can toast a slice for breakfast or use two square slices to make a sandwich.' },
    { sheet: objects, tile: 1, word: 'pizza', alt: 'Пицца', description: 'This round dish has cheese, tomatoes and green leaves on top. One slice is already cut.' },
    { sheet: objects, tile: 7, word: 'hot dog', alt: 'Хот-дог', description: 'It is a long sausage in a soft bun with ketchup on top.' },
  ],
  [
    { sheet: objects, tile: 4, word: 'cowboy hat', alt: 'Ковбойская шляпа', description: 'Cowboys wear this on their heads. It is brown and has a wide brim to keep the sun out.' },
    { sheet: objects, tile: 9, word: 'scrunchie', alt: 'Резинка для волос', description: 'This soft, stretchy band is covered in red fabric. You use it to hold your hair in a ponytail.' },
    { sheet: scenes, tile: 2, word: 'dentist', alt: 'Стоматолог', description: 'He wears a white coat and works next to a blue chair and a lamp. He looks after your teeth.' },
  ],
]
