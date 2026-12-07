export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';

const MIN_QUALITY = 0;
const MAX_QUALITY = 50;
const BACKSTAGE_DOUBLE_INCREASE_THRESHOLD = 11;
const BACKSTAGE_TRIPLE_INCREASE_THRESHOLD = 6;

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      if (!GildedRose.isAgedBrie(item) && !GildedRose.isBackstagePasses(item)) {
        if (!GildedRose.isSulfuras(item)) {
          GildedRose.decreaseQuality(item);
        }
      } else {
        GildedRose.increaseQuality(item);

        if (GildedRose.isBackstagePasses(item)) {
          if (item.sellIn < BACKSTAGE_DOUBLE_INCREASE_THRESHOLD) {
            GildedRose.increaseQuality(item);
          }

          if (item.sellIn < BACKSTAGE_TRIPLE_INCREASE_THRESHOLD) {
            GildedRose.increaseQuality(item);
          }
        }
      }

      if (!GildedRose.isSulfuras(item)) {
        item.sellIn = item.sellIn - 1;
      }

      if (GildedRose.isExpired(item)) {
        if (!GildedRose.isAgedBrie(item)) {
          if (!GildedRose.isBackstagePasses(item)) {
            if (!GildedRose.isSulfuras(item)) {
              GildedRose.decreaseQuality(item);
            }
          } else {
            item.quality = MIN_QUALITY;
          }
        } else {
          GildedRose.increaseQuality(item);
        }
      }
    }

    return this.items;
  }

  private static isAgedBrie(item: Item): boolean {
    return item.name === AGED_BRIE;
  }

  private static isSulfuras(item: Item): boolean {
    return item.name === SULFURAS;
  }

  private static isBackstagePasses(item: Item): boolean {
    return item.name === BACKSTAGE_PASSES;
  }

  private static isExpired(item: Item): boolean {
    return item.sellIn < 0;
  }

  private static increaseQuality(item: Item): void {
    if (item.quality < MAX_QUALITY) {
      item.quality = item.quality + 1;
    }
  }

  private static decreaseQuality(item: Item): void {
    if (item.quality > MIN_QUALITY) {
      item.quality = item.quality - 1;
    }
  }
}
