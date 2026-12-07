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
      this.updateItem(item);
    }

    return this.items;
  }

  private updateItem(item: Item): void {
    if (GildedRose.isSulfuras(item)) {
      return;
    }

    this.updateQualityForTheDay(item);
    GildedRose.decreaseSellIn(item);

    if (GildedRose.isExpired(item)) {
      this.updateQualityOnceExpired(item);
    }
  }

  private updateQualityForTheDay(item: Item): void {
    switch (item.name) {
      case AGED_BRIE:
        GildedRose.increaseQuality(item);
        break;
      case BACKSTAGE_PASSES:
        this.increaseBackstagePassesQuality(item);
        break;
      default:
        GildedRose.decreaseQuality(item);
    }
  }

  private updateQualityOnceExpired(item: Item): void {
    switch (item.name) {
      case AGED_BRIE:
        GildedRose.increaseQuality(item);
        break;
      case BACKSTAGE_PASSES:
        item.quality = MIN_QUALITY;
        break;
      default:
        GildedRose.decreaseQuality(item);
    }
  }

  private increaseBackstagePassesQuality(item: Item): void {
    GildedRose.increaseQuality(item);

    if (item.sellIn < BACKSTAGE_DOUBLE_INCREASE_THRESHOLD) {
      GildedRose.increaseQuality(item);
    }

    if (item.sellIn < BACKSTAGE_TRIPLE_INCREASE_THRESHOLD) {
      GildedRose.increaseQuality(item);
    }
  }

  private static decreaseSellIn(item: Item): void {
    item.sellIn = item.sellIn - 1;
  }

  private static isSulfuras(item: Item): boolean {
    return item.name === SULFURAS;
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
