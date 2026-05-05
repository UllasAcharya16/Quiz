/**
 * Utility to generate math questions based on difficulty
 */

export const generateMathQuestion = (difficulty) => {
  let question = '';
  let answer = 0;
  let options = [];

  const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  if (difficulty === 'easy') {
    const num1 = getRandomInt(1, 20);
    const num2 = getRandomInt(1, 20);
    const isAddition = Math.random() > 0.5;

    if (isAddition) {
      question = `${num1} + ${num2} = ?`;
      answer = num1 + num2;
    } else {
      // Ensure positive result for easy questions
      const [max, min] = num1 >= num2 ? [num1, num2] : [num2, num1];
      question = `${max} - ${min} = ?`;
      answer = max - min;
    }
  } else if (difficulty === 'medium') {
    const isMultiplication = Math.random() > 0.5;

    if (isMultiplication) {
      const num1 = getRandomInt(2, 12);
      const num2 = getRandomInt(2, 12);
      question = `${num1} × ${num2} = ?`;
      answer = num1 * num2;
    } else {
      // Ensure whole number division
      const num2 = getRandomInt(2, 10);
      const tempAnswer = getRandomInt(2, 10);
      const num1 = num2 * tempAnswer;
      question = `${num1} ÷ ${num2} = ?`;
      answer = tempAnswer;
    }
  } else if (difficulty === 'hard') {
    // Algebra: ax + b = c
    const a = getRandomInt(2, 5);
    const x = getRandomInt(1, 10);
    const b = getRandomInt(1, 20);
    const c = a * x + b;
    
    question = `${a}x + ${b} = ${c}. Find x.`;
    answer = x;
  }

  // Generate 3 unique distractors
  options = [answer];
  while (options.length < 4) {
    const distractor = answer + getRandomInt(-5, 5);
    if (!options.includes(distractor) && distractor >= 0) {
      options.push(distractor);
    }
  }

  // Shuffle options
  const shuffledOptions = options
    .sort(() => Math.random() - 0.5)
    .map(String);

  return {
    question,
    options: shuffledOptions,
    answer: String(answer),
    difficulty
  };
};
