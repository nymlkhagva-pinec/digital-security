// Password strength estimation hook
'use client';

import { useState, useCallback, useMemo } from 'react';

export interface PasswordStrengthResult {
  score: number; // 0-4 (very weak to very strong)
  label: string;
  entropy: number; // bits
  crackTime: string;
  suggestions: string[];
  isPassphrase: boolean;
}

const COMMON_PASSWORDS = new Set([
  '123456', 'password', '123456789', '12345678', '12345',
  '1234567', '1234567890', 'qwerty', 'abc123', 'password123',
  'admin', 'letmein', 'welcome', 'monkey', 'dragon',
]);

const DICTIONARY_WORDS = [
  'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'i',
  'it', 'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at',
  'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she',
  'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what',
];

function calculateEntropy(password: string): number {
  if (!password) return 0;

  let poolSize = 0;
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[^a-zA-Z0-9]/.test(password);

  if (hasLower) poolSize += 26;
  if (hasUpper) poolSize += 26;
  if (hasNumber) poolSize += 10;
  if (hasSymbol) poolSize += 32; // Common symbols

  // Check for dictionary words (reduce entropy)
  const lowerPassword = password.toLowerCase();
  let dictionaryPenalty = 0;
  DICTIONARY_WORDS.forEach((word) => {
    if (lowerPassword.includes(word) && word.length > 2) {
      dictionaryPenalty += word.length;
    }
  });

  // Check for common patterns
  let patternPenalty = 0;
  if (/123|abc|qwe|asd|zxc/i.test(password)) patternPenalty += 5;
  if (/(.)\1{2,}/.test(password)) patternPenalty += 3; // Repeated chars

  const effectiveLength = Math.max(password.length - dictionaryPenalty - patternPenalty, 1);
  return effectiveLength * Math.log2(Math.max(poolSize, 2));
}

function estimateCrackTime(entropy: number): string {
  // Assuming 1 billion guesses per second (offline attack)
  const guessesPerSecond = 1e9;
  const combinations = Math.pow(2, entropy);
  const seconds = combinations / guessesPerSecond / 2; // Average case

  if (seconds < 1) return 'Мөнгөн секундын дотор';
  if (seconds < 60) return `${Math.round(seconds)} секунд`;
  if (seconds < 3600) return `${Math.round(seconds / 60)} минут`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)} цаг`;
  if (seconds < 31536000) return `${Math.round(seconds / 86400)} өдөр`;
  if (seconds < 315360000) return `${Math.round(seconds / 31536000)} жил`;
  return 'Тэрбум жил';
}

function isPassphrase(password: string): boolean {
  const words = password.split(/[-\s]+/).filter((w) => w.length > 0);
  return words.length >= 4 && words.every((w) => /^[a-zA-Zа-яА-Я]+$/.test(w));
}

function getSuggestions(password: string, entropy: number): string[] {
  const suggestions: string[] = [];
  const lower = password.toLowerCase();

  if (!password) return ['Нууц үг оруулна уу'];

  if (password.length < 12) {
    suggestions.push('12-оос дээш тэмдэгттэй байх ёстой');
  }

  if (!/[A-Z]/.test(password)) {
    suggestions.push('Том үсэг нэмэх');
  }

  if (!/[0-9]/.test(password)) {
    suggestions.push('Тоо нэмэх');
  }

  if (!/[^a-zA-Z0-9]/.test(password)) {
    suggestions.push('Таным тэмдэгт нэмэх (!@#$% г.м.)');
  }

  if (COMMON_PASSWORDS.has(lower)) {
    suggestions.push('Энэ нь аль эвдээ түлхүүр үг — өөрчлөнө үү');
  }

  if (/123|abc|qwe|asd|zxc/i.test(password)) {
    suggestions.push('Давраалтын дараалал (123, abc) зайлшж авчрахад');
  }

  if (entropy < 30) {
    suggestions.push('Passphrase ашиглахыг санал болгодог (жишээ: морь-цай-нар-гэр-77)');
  }

  if (suggestions.length === 0) {
    suggestions.push('Маш сайн нууц үг! Нэг данс = нэг нууц үг нарийвчлан хадгалаарай');
  }

  return suggestions;
}

export function usePasswordStrength() {
  const [password, setPassword] = useState('');

  const result = useMemo((): PasswordStrengthResult => {
    if (!password) {
      return {
        score: 0,
        label: '',
        entropy: 0,
        crackTime: '',
        suggestions: ['Нууц үг оруулна уу'],
        isPassphrase: false,
      };
    }

    const entropy = calculateEntropy(password);
    const passphrase = isPassphrase(password);

    // Score 0-4 based on entropy
    let score = 0;
    if (entropy >= 60) score = 4;
    else if (entropy >= 45) score = 3;
    else if (entropy >= 30) score = 2;
    else if (entropy >= 15) score = 1;

    const labels = ['Маш муу', 'Муу', 'Дунд', 'Сайн', 'Маш сайн'];
    const label = labels[score];

    return {
      score,
      label,
      entropy: Math.round(entropy * 10) / 10,
      crackTime: estimateCrackTime(entropy),
      suggestions: getSuggestions(password, entropy),
      isPassphrase: passphrase,
    };
  }, [password]);

  const updatePassword = useCallback((newPassword: string) => {
    setPassword(newPassword);
  }, []);

  return {
    password,
    strength: result,
    // Destructured for convenience
    entropy: result.entropy,
    crackTime: result.crackTime,
    suggestions: result.suggestions,
    score: result.score,
    label: result.label,
    isPassphrase: result.isPassphrase,
    updatePassword,
  };
}