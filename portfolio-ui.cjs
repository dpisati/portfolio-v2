// Once UI imports its own barrels across client boundaries. These unused
// re-exports otherwise ship charts and emoji data on every route.
module.exports = function portfolioUI(source) {
  return source.replace(/^export .* from "\.\/(?:data\/[^"]+|EmojiPicker(?:Dropdown)?)";$/gm, "");
};
