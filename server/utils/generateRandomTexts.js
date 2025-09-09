export const generateRandomTexts = (count) => {
  const characters = 'abcdefghijklmnopqrstuvwxyz0123456789';

  let randomText = '';
  for (let i = 0; i < count; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    randomText += characters[randomIndex];
  }

  return randomText;
};
