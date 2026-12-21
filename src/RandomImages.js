import part1 from './assets/part1.png'
import part2 from './assets/images/part2.png'
import part3 from './assets/images/part3.png'
import part4 from './assets//images/part4.png'

function getRandomPair(images) {
  const shuffled = [...images].sort(() => Math.random() - 0.5);
  return { left: shuffled[0], right: shuffled[1] };
}

export default getRandomPair