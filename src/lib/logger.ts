/**
 * Logging utility with different levels and environments
 */

type LogLevel = "debug" | "info" | "warn" | "error";
type LogContext = Record<string, any>;

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  context?: LogContext;
  stackTrace?: string;
}

class Logger {
  private isDevelopment: boolean;
  private logs: LogEntry[] = [];
  private maxLogs: number = 1000;

  constructor() {
    this.isDevelopment = process.env.NODE_ENV === "development";
  }

  /**
   * Format message with context
   */
  private formatMessage(level: LogLevel, message: string, context?: LogContext): string {
    const timestamp = new Date().toISOString();
    let formatted = `[${timestamp}] [${level.toUpperCase()}] ${message}`;

    if (context && Object.keys(context).length > 0) {
      formatted += ` ${JSON.stringify(context, null, 2)}`;
    }

    return formatted;
  }

  /**
   * Log message at debug level
   */
  debug(message: string, context?: LogContext): void {
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level: "debug",
      message,
      context,
    };

    this.addLog(entry);

    if (this.isDevelopment) {
      console.debug(this.formatMessage("debug", message, context));
    }
  }

  /**
   * Log message at info level
   */
  info(message: string, context?: LogContext): void {
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level: "info",
      message,
      context,
    };

    this.addLog(entry);
    console.log(this.formatMessage("info", message, context));
  }

  /**
   * Log message at warn level
   */
  warn(message: string, context?: LogContext): void {
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level: "warn",
      message,
      context,
    };

    this.addLog(entry);
    console.warn(this.formatMessage("warn", message, context));
  }

  /**
   * Log message at error level
   */
  error(message: string, error?: Error | string, context?: LogContext): void {
    let stackTrace: string | undefined;

    if (error instanceof Error) {
      stackTrace = error.stack;
    }

    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level: "error",
      message,
      context: {
        ...context,
        error: error instanceof Error ? error.message : error,
      },
      stackTrace,
    };

    this.addLog(entry);
    console.error(this.formatMessage("error", message, entry.context));
  }

  /**
   * Log performance metrics
   */
  perf(label: string, duration: number, threshold?: number): void {
    const context = { duration: `${duration}ms` };

    if (threshold && duration > threshold) {
      this.warn(`Performance: ${label} took ${duration}ms (threshold: ${threshold}ms)`, context);
    } else {
      this.debug(`Performance: ${label} completed in ${duration}ms`, context);
    }
  }

  /**
   * Time an operation
   */
  time<T>(label: string, fn: () => T, threshold?: number): T {
    const start = performance.now();
    const result = fn();
    const duration = Math.round(performance.now() - start);
    this.perf(label, duration, threshold);
    return result;
  }

  /**
   * Time an async operation
   */
  async timeAsync<T>(label: string, fn: () => Promise<T>, threshold?: number): Promise<T> {
    const start = performance.now();
    const result = await fn();
    const duration = Math.round(performance.now() - start);
    this.perf(label, duration, threshold);
    return result;
  }

  /**
   * Add log entry to history
   */
  private addLog(entry: LogEntry): void {
    this.logs.push(entry);

    // Keep logs array from growing too large
    if (this.logs.length > this.maxLogs) {
      this.logs.shift();
    }
  }

  /**
   * Get all logged entries
   */
  getLogs(level?: LogLevel): LogEntry[] {
    if (level) {
      return this.logs.filter(log => log.level === level);
    }
    return [...this.logs];
  }

  /**
   * Clear all logs
   */
  clearLogs(): void {
    this.logs = [];
  }

  /**
   * Export logs as JSON
   */
  exportLogs(): string {
    return JSON.stringify(this.logs, null, 2);
  }

  /**
   * Get logs summary
   */
  getSummary(): Record<LogLevel, number> {
    return {
      debug: this.logs.filter(l => l.level === "debug").length,
      info: this.logs.filter(l => l.level === "info").length,
      warn: this.logs.filter(l => l.level === "warn").length,
      error: this.logs.filter(l => l.level === "error").length,
    };
  }
}

// Export singleton instance
export const logger = new Logger();

export type { LogLevel, LogContext, LogEntry };
