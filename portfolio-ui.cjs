// Once UI imports its own barrels across client boundaries, so every route would
// ship all of it. This drops re-exports that neither this site nor the components
// it uses need. Before using one of these, remove it from the list, along with
// any component that it imports.
const unused = [
  "ArrowNavigationContext", "AutoScroll", "Badge", "Banner", "BlockQuote", "Checkbox", "Chip",
  "ColorInput", "CompareImage", "ContextMenu", "CountFx", "CursorCard", "DateInput", "DatePicker",
  "DateRangeInput", "DateRangePicker", "Dialog", "Dropdown", "DropdownWrapper", "EmojiPicker",
  "EmojiPickerDropdown", "FlipFx", "FocusTrap", "GlitchFx", "HoloFx", "InfiniteScroll",
  "InteractiveDetails", "Kbd", "LetterFx", "Logo", "LogoCloud", "NavIcon", "NumberInput", "OTPInput",
  "OgCard", "Option", "Particle", "ProgressBar", "Pulse", "RadioButton", "ScrollToTop",
  "SegmentedControl", "Select", "StyleOverlay", "StylePanel", "Switch", "TagInput", "ThemeSwitcher",
  "TiltFx", "User", "UserMenu",
  // modules
  "code/CodeBlock", "media/MediaUpload", "navigation/HeadingNav", "navigation/Kbar",
  "navigation/MegaMenu", "navigation/MobileMegaMenu",
];
const pattern = new RegExp(`^export .* from "\\./(?:data/[^"]+|${unused.join("|")})";$`, "gm");

module.exports = function portfolioUI(source) {
  return source.replace(pattern, "");
};
