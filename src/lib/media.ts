export const ORIGIN = 'https://www.dctbangkok.com/assets/'

// ponytail: originals are 4-6k px / several MB, so photos go through the wsrv.nl resizer;
// <Photo> falls back to the original on error. Host resized copies yourself to drop this.
export const resized = (path: string, w = 1600) =>
  `https://wsrv.nl/?w=${w}&q=78&output=webp&url=www.dctbangkok.com/assets/${path.replace(/%/g, '%25')}`
