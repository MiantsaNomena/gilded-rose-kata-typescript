import type { Item } from './gilded-rose';
import type { ItemUpdater } from './item-updater';
import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassUpdater } from './backstage-pass-updater';
import { DegradingItemUpdater } from './degrading-item-updater';
import { SulfurasUpdater } from './sulfuras-updater';

const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
const CONJURED_PREFIX = 'Conjured';

export class ItemUpdaterFactory {
  private readonly defaultUpdater: ItemUpdater = new DegradingItemUpdater(1);

  private readonly conjuredUpdater: ItemUpdater = new DegradingItemUpdater(2);

  private readonly updatersByName: { [name: string]: ItemUpdater } = {
    [AGED_BRIE]: new AgedBrieUpdater(),
    [SULFURAS]: new SulfurasUpdater(),
    [BACKSTAGE_PASSES]: new BackstagePassUpdater(),
  };

  updaterFor(item: Item): ItemUpdater {
    if (item === null || item === undefined) {
      throw new TypeError('item must not be null');
    }

    if (item.name === null || item.name === undefined) {
      throw new TypeError('item name must not be null');
    }

    const updater = this.updatersByName[item.name];
    if (updater !== undefined) {
      return updater;
    }

    return item.name.indexOf(CONJURED_PREFIX) === 0 ? this.conjuredUpdater : this.defaultUpdater;
  }
}
