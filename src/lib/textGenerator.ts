import { TestText } from '@/types/experiment';

export function generateTestText(
  lineCount: number = 12,
  charsPerLine: number = 50,
  targetChar: string = '',
  targetCount: number = 5
): TestText {
  const uppercaseLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercaseLetters = 'abcdefghijklmnopqrstuvwxyz';
  const allChars = uppercaseLetters + lowercaseLetters;
  const safeLineCount = Math.min(Math.max(Math.floor(lineCount), 1), 80);
  const safeCharsPerLine = Math.min(Math.max(Math.floor(charsPerLine), 1), 120);
  const totalChars = safeLineCount * safeCharsPerLine;
  const normalizedTarget = targetChar.trim().slice(0, 1);

  if (!normalizedTarget) {
    throw new Error('请先设置目标字符');
  }

  const safeTargetCount = Math.min(Math.max(targetCount, 1), totalChars);
  const targetIndexes = new Set<number>();

  while (targetIndexes.size < safeTargetCount) {
    targetIndexes.add(Math.floor(Math.random() * totalChars));
  }

  const content: string[][] = Array.from({ length: safeLineCount }, () =>
    Array(safeCharsPerLine).fill('')
  );
  const targetPositions: { row: number; col: number }[] = [];

  for (let index = 0; index < totalChars; index++) {
    const row = Math.floor(index / safeCharsPerLine);
    const col = index % safeCharsPerLine;

    if (targetIndexes.has(index)) {
      content[row][col] = normalizedTarget;
      targetPositions.push({ row, col });
      continue;
    }

    let randomChar = allChars[Math.floor(Math.random() * allChars.length)];
    while (randomChar === normalizedTarget) {
      randomChar = allChars[Math.floor(Math.random() * allChars.length)];
    }

    content[row][col] = randomChar;
  }

  return {
    content,
    targetChar: normalizedTarget,
    targetPositions,
    totalChars
  };
}
