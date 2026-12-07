import type { Item } from './gilded-rose';
import type { ItemUpdater } from './item-updater';
import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassUpdater } from './backstage-pass-updater';
import { NormalItemUpdater } from './normal-item-updater';
import { SulfurasUpdater } from './sulfuras-updater';

const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';

export class ItemUpdaterFactory {
  private readonly defaultUpdater: ItemUpdater = new NormalItemUpdater();

  private readonly updatersByName: { [name: string]: ItemUpdater } = {
    [AGED_BRIE]: new AgedBrieUpdater(),
    [SULFURAS]: new SulfurasUpdater(),
    [BACKSTAGE_PASSES]: new BackstagePassUpdater(),
  };

  updaterFor(item: Item): ItemUpdater {
    const updater = this.updatersByName[item.name];

    return updater !== undefined ? updater : this.defaultUpdater;
  }
}
