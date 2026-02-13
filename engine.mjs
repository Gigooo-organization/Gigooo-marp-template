/**
 * Marp Custom Engine with Twemoji Support
 * Converts Unicode emoji to Twemoji SVG images for consistent PDF/HTML rendering
 */

import { Marp } from '@marp-team/marp-core';

// Twemoji CDN base URL
const TWEMOJI_BASE = 'https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/svg/';

/**
 * Convert a Unicode emoji to its hex code point representation
 * @param {string} emoji - The emoji character
 * @returns {string} - Hex code points joined by '-'
 */
function emojiToCodePoint(emoji) {
  const codePoints = [];
  for (const char of emoji) {
    const cp = char.codePointAt(0);
    // Skip variation selectors (FE0F, FE0E)
    if (cp !== 0xfe0f && cp !== 0xfe0e) {
      codePoints.push(cp.toString(16));
    }
  }
  return codePoints.join('-');
}

/**
 * Replace emoji in text with Twemoji SVG img tags
 * @param {string} text - Input text containing emoji
 * @returns {string} - Text with emoji replaced by img tags
 */
function replaceEmojiWithTwemoji(text) {
  // Unicode emoji regex pattern (covers most common emoji)
  const emojiRegex = /(?:\p{Emoji_Presentation}|\p{Emoji}\uFE0F)(?:\u200D(?:\p{Emoji_Presentation}|\p{Emoji}\uFE0F))*/gu;

  return text.replace(emojiRegex, (emoji) => {
    const codePoint = emojiToCodePoint(emoji);
    const url = `${TWEMOJI_BASE}${codePoint}.svg`;
    return `<img src="${url}" alt="${emoji}" class="twemoji" style="height: 1.2em; width: 1.2em; vertical-align: -0.2em; display: inline-block;" />`;
  });
}

export default (opts) => {
  const marp = new Marp(opts);

  // Store original markdown-it render rules
  const originalTextRule = marp.markdown.renderer.rules.text;
  const originalHtmlInlineRule = marp.markdown.renderer.rules.html_inline;

  // Override text rendering to replace emoji
  marp.markdown.renderer.rules.text = (tokens, idx, options, env, self) => {
    const token = tokens[idx];
    token.content = replaceEmojiWithTwemoji(token.content);

    if (originalTextRule) {
      return originalTextRule(tokens, idx, options, env, self);
    }
    return token.content;
  };

  // Handle inline HTML that might contain emoji
  marp.markdown.renderer.rules.html_inline = (tokens, idx, options, env, self) => {
    const token = tokens[idx];
    token.content = replaceEmojiWithTwemoji(token.content);

    if (originalHtmlInlineRule) {
      return originalHtmlInlineRule(tokens, idx, options, env, self);
    }
    return token.content;
  };

  return marp;
};
