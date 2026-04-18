// utils/logger.ts
// Small, readable logger to keep console output consistent across tests.

class Logger {
  info(message: string, ...args: unknown[]): void {
    console.log(`[INFO] ${message}`, ...args);
  }

  warn(message: string, ...args: unknown[]): void {
    console.warn(`[WARN] ${message}`, ...args);
  }

  error(message: string, ...args: unknown[]): void {
    console.error(`[ERROR] ${message}`, ...args);
  }

  step(message: string, ...args: unknown[]): void {
    console.log(`\n=== ${message} ===`, ...args);
  }
}

export default new Logger();
