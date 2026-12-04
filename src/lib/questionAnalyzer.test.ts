import { describe, test } from 'node:test';
import { strict as assert } from 'node:assert';
import { classifyQuestion } from './questionAnalyzer';

const joinsQuiz = [
  { role: 'user', content: 'Explain SQL joins' },
  { role: 'assistant', content: 'INNER JOIN returns rows matching in both tables.' },
  { role: 'user', content: 'Ask me a multiple-choice quiz question on joins' },
  { role: 'assistant', content: 'Which join returns only matching rows? A) LEFT JOIN B) INNER JOIN C) FULL JOIN D) CROSS JOIN' },
];

describe('hybrid learning assistant routing', () => {
  test('B after a SQL joins quiz uses the assistant with conversation context', () => {
    assert.equal(classifyQuestion('B', joinsQuiz), 'COMPLEX');
  });
  test('letter and numbered selections never become encyclopedia lookups', () => {
    for (const reply of ['A', 'b', 'C.', 'D)', '2', 'Option B', 'I choose B', 'My answer is B']) {
      assert.equal(classifyQuestion(reply), 'COMPLEX', reply);
    }
  });
  test('option text and short follow-ups retain quiz context', () => {
    for (const reply of ['INNER JOIN', 'yes', 'why', 'another question', 'What is the correct answer?', 'What is B?']) {
      assert.equal(classifyQuestion(reply, joinsQuiz), 'COMPLEX', reply);
    }
  });
  test('quiz requests use the assistant even in a new conversation', () => {
    assert.equal(classifyQuestion('SQL joins quiz'), 'COMPLEX');
    assert.equal(classifyQuestion('multiple-choice question on joins'), 'COMPLEX');
  });
  test('independent definitions still use the simple retrieval path', () => {
    assert.equal(classifyQuestion('photosynthesis'), 'SIMPLE');
    assert.equal(classifyQuestion('What is photosynthesis?'), 'SIMPLE');
    assert.equal(classifyQuestion('What is the letter B?'), 'SIMPLE');
  });
});