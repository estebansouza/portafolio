import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

export const C = {
  ink: '#17121A',
  cream: '#F3EDE2',
  white: '#FFFCF6',
  red: '#FF4A1C',
  lilac: '#C7B2FF',
  butter: '#FFD45C',
  grey: '#8D8490',
};

export const SANS = 'Bricolage';
export const SERIF = 'InstrumentSerif';

const fonts: [string, string, string, string][] = [
  [SANS, 'bricolage-grotesque-latin-500-normal', '500', 'normal'],
  [SANS, 'bricolage-grotesque-latin-700-normal', '700', 'normal'],
  [SANS, 'bricolage-grotesque-latin-800-normal', '800', 'normal'],
  [SERIF, 'instrument-serif-latin-400-normal', '400', 'normal'],
  [SERIF, 'instrument-serif-latin-400-italic', '400', 'italic'],
];
for (const [family, file, weight, style] of fonts) {
  loadFont({family, url: staticFile(`${file}.woff2`), weight, style});
}
