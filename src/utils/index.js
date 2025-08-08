export const shortenText = (text, n) => {
  if (text.length > n) { // Fixed typo here
    return text.slice(0, n) + "..."; // Added "..." for truncation
  }
  return text;
};
