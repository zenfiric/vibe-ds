export default {
  // Use the developer tokens file as the single source of truth
  source: ['my_tokens_for_dev.json'],
  platforms: {
    css: {
      transformGroup: 'tokens-studio',
      buildPath: 'src/styles/',
      files: [
        { destination: 'tokens.css', format: 'css/variables', options: { selector: ':root' } }
      ]
    }
  }
};


