import { readFileSync } from 'node:fs';
import { generateRoomText } from './text-generator.js';

const products = JSON.parse(
  readFileSync(new URL('../data/products.json', import.meta.url), 'utf-8')
);

for (const product of products) {
  const text = generateRoomText(product);

  console.log('------------------------------');
  console.log(`商品名: ${product.name}`);
  console.log('');
  console.log(text);
  console.log('');
}
