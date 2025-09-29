import StyleDictionary from 'style-dictionary';
import { register } from '@tokens-studio/sd-transforms';
import config from './sd.config.mjs';

register(StyleDictionary);

async function build() {
  const sd = new StyleDictionary(config);
  await sd.buildAllPlatforms();
  console.log('✔ Tokens built: src/styles/tokens.css');
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});


