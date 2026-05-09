/**
 * Validation utilities for common patterns
 */

export const validators = {
  /**
   * Validate email format
   */
  email: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Validate password strength
   */
  password: (password: string): { isValid: boolean; strength: 'weak' | 'medium' | 'strong' } => {
    if (password.length < 6) {
      return { isValid: false, strength: 'weak' };
    }

    let strength: 'weak' | 'medium' | 'strong' = 'weak';
    let score = 0;

    // Length
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;

    // Complexity
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[!@#$%^&*]/.test(password)) score++;

    if (score >= 4) strength = 'strong';
    else if (score >= 2) strength = 'medium';

    return { isValid: score >= 2, strength };
  },

  /**
   * Validate URL format
   */
  url: (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Check if string is a valid integer
   */
  integer: (value: string): boolean => {
    return /^-?\d+$/.test(value);
  },

  /**
   * Check if string is a valid positive integer
   */
  positiveInteger: (value: string): boolean => {
    return /^\d+$/.test(value);
  },

  /**
   * Check if string is a valid rating (1-10)
   */
  rating: (value: number): boolean => {
    return value >= 0 && value <= 10;
  },
};

/**
 * String transformation utilities
 */
export const stringUtils = {
  /**
   * Capitalize first letter of string
   */
  capitalize: (str: string): string => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  },

  /**
   * Truncate string to max length with ellipsis
   */
  truncate: (str: string, maxLength: number): string => {
    if (str.length <= maxLength) return str;
    return str.slice(0, maxLength - 3) + '...';
  },

  /**
   * Convert string to slug (URL-friendly)
   */
  slug: (str: string): string => {
    return str
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  },

  /**
   * Remove extra whitespace
   */
  cleanWhitespace: (str: string): string => {
    return str.trim().replace(/\s+/g, ' ');
  },
};

/**
 * Number formatting utilities
 */
export const numberUtils = {
  /**
   * Format number with commas
   */
  formatComma: (num: number): string => {
    return num.toLocaleString('en-US');
  },

  /**
   * Format number as compact notation (1.2K, 1.5M, etc.)
   */
  formatCompact: (num: number): string => {
    if (num >= 1_000_000) {
      return (num / 1_000_000).toFixed(1) + 'M';
    }
    if (num >= 1_000) {
      return (num / 1_000).toFixed(1) + 'K';
    }
    return num.toString();
  },

  /**
   * Format number as percentage
   */
  formatPercent: (num: number, decimals: number = 0): string => {
    return (num * 100).toFixed(decimals) + '%';
  },

  /**
   * Clamp number between min and max
   */
  clamp: (num: number, min: number, max: number): number => {
    return Math.min(Math.max(num, min), max);
  },

  /**
   * Round to specific decimal places
   */
  round: (num: number, decimals: number = 0): number => {
    return Math.round(num * Math.pow(10, decimals)) / Math.pow(10, decimals);
  },
};

/**
 * Array utilities
 */
export const arrayUtils = {
  /**
   * Remove duplicates from array
   */
  unique: <T>(arr: T[]): T[] => {
    return Array.from(new Set(arr));
  },

  /**
   * Shuffle array (Fisher-Yates algorithm)
   */
  shuffle: <T>(arr: T[]): T[] => {
    const result = [...arr];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  },

  /**
   * Chunk array into smaller arrays
   */
  chunk: <T>(arr: T[], size: number): T[][] => {
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  },

  /**
   * Flatten nested array
   */
  flatten: <T>(arr: (T | T[])[]): T[] => {
    return arr.reduce<T[]>((acc, val) => {
      return acc.concat(Array.isArray(val) ? arrayUtils.flatten(val) : val);
    }, []);
  },

  /**
   * Find differences between two arrays
   */
  difference: <T>(arr1: T[], arr2: T[]): T[] => {
    return arr1.filter(item => !arr2.includes(item));
  },
};

/**
 * Date utilities
 */
export const dateUtils = {
  /**
   * Check if date is valid
   */
  isValid: (date: Date | string): boolean => {
    const d = new Date(date);
    return d instanceof Date && !isNaN(d.getTime());
  },

  /**
   * Format date as ISO string
   */
  toISO: (date: Date): string => {
    return date.toISOString();
  },

  /**
   * Get age from birthdate
   */
  getAge: (birthDate: Date | string): number => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  },

  /**
   * Check if date is in the past
   */
  isPast: (date: Date | string): boolean => {
    return new Date(date) < new Date();
  },

  /**
   * Check if date is in the future
   */
  isFuture: (date: Date | string): boolean => {
    return new Date(date) > new Date();
  },

  /**
   * Get days between two dates
   */
  daysBetween: (date1: Date | string, date2: Date | string): number => {
    const d1 = new Date(date1).getTime();
    const d2 = new Date(date2).getTime();
    return Math.abs((d2 - d1) / (1000 * 60 * 60 * 24));
  },
};

/**
 * Object utilities
 */
export const objectUtils = {
  /**
   * Deep clone object
   */
  deepClone: <T>(obj: T): T => {
    return JSON.parse(JSON.stringify(obj));
  },

  /**
   * Merge objects (shallow)
   */
  merge: <T extends Record<string, any>>(obj1: T, obj2: Partial<T>): T => {
    return { ...obj1, ...obj2 };
  },

  /**
   * Pick specific keys from object
   */
  pick: <T extends Record<string, any>, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> => {
    const result = {} as Pick<T, K>;
    keys.forEach(key => {
      result[key] = obj[key];
    });
    return result;
  },

  /**
   * Omit specific keys from object
   */
  omit: <T extends Record<string, any>, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> => {
    const result = { ...obj };
    keys.forEach(key => {
      delete result[key];
    });
    return result as Omit<T, K>;
  },

  /**
   * Check if object is empty
   */
  isEmpty: (obj: Record<string, any>): boolean => {
    return Object.keys(obj).length === 0;
  },

  /**
   * Get all keys including nested
   */
  flatKeys: (obj: Record<string, any>, prefix = ''): string[] => {
    const keys: string[] = [];
    Object.entries(obj).forEach(([key, value]) => {
      const fullKey = prefix ? `${prefix}.${key}` : key;
      keys.push(fullKey);
      if (typeof value === 'object' && value !== null) {
        keys.push(...objectUtils.flatKeys(value, fullKey));
      }
    });
    return keys;
  },
};
