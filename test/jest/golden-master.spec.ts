import * as fs from 'fs';
import * as path from 'path';

import { Item, GildedRose } from '@/gilded-rose';

const NAMES = [
  '+5 Dexterity Vest',
  'Aged Brie',
  'Sulfuras, Hand of Ragnaros',
  'Backstage passes to a TAFKAL80ETC concert',
];
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const DAYS = 3;
const REFERENCE = path.join(__dirname, '..', 'resources', 'golden-master.txt');

function simulateOne(lines: string[], name: string, sellIn: number, quality: number): void {
  const item = new Item(name, sellIn, quality);
  const app = new GildedRose([item]);

  let line = `${item.name}, ${item.sellIn}, ${item.quality}`;
  for (let day = 1; day <= DAYS; day++) {
    app.updateQuality();
    line += ` -> ${item.sellIn},${item.quality}`;
  }

  lines.push(line);
}

function simulate(): string {
  const lines: string[] = [];

  for (const name of NAMES) {
    for (let sellIn = -2; sellIn <= 15; sellIn++) {
      for (let quality = 0; quality <= 50; quality++) {
        simulateOne(lines, name, sellIn, quality);
      }
    }
  }

  for (let sellIn = -2; sellIn <= 15; sellIn++) {
    simulateOne(lines, SULFURAS, sellIn, 80);
  }

  return `${lines.join('\n')}\n`;
}

describe('Golden master', () => {
  it('matches the reference behavior', () => {
    const actual = simulate();

    if (process.env.GOLDEN_UPDATE === '1') {
      fs.mkdirSync(path.dirname(REFERENCE), { recursive: true });
      fs.writeFileSync(REFERENCE, actual, 'utf8');
    }

    const expected = fs.readFileSync(REFERENCE, 'utf8').replace(/\r\n/g, '\n');
    expect(actual).toBe(expected);
  });
});
