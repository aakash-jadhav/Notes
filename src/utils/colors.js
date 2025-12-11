// Generate random pastel colors for tags
export const pastelColors = [
  '#FFB3BA', '#FFDFBA', '#FFFFBA', '#BAFFC9', '#BAE1FF',
  '#E0BBE4', '#FFCCCB', '#B4E4FF', '#C7CEEA', '#F0E6FF',
  '#FFE5B4', '#E8F5E9', '#FFF3E0', '#E1F5FE', '#F3E5F5',
  '#FFECB3', '#C5E1A5', '#B2EBF2', '#F8BBD0', '#D1C4E9',
  '#FFCCBC', '#B2DFDB', '#C8E6C9', '#FFE0B2', '#BBDEFB',
];

export const getRandomPastelColor = () => {
  return pastelColors[Math.floor(Math.random() * pastelColors.length)];
};

export const getTagColor = (tagName, existingTags = []) => {
  const existingTag = existingTags.find(tag => tag.name === tagName);
  if (existingTag) {
    return existingTag.color;
  }
  return getRandomPastelColor();
};

