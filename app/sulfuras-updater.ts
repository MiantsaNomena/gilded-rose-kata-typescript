import type { Item } from './gilded-rose';
import type { ItemUpdater } from './item-updater';

export class SulfurasUpdater implements ItemUpdater {
  update(item: Item): void {
    // Sulfuras is legendary: it is never sold and never loses quality.
  }
}
