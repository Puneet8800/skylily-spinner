#!/usr/bin/env node
/**
 * skylily-spinner v1.0.0
 * Progress indicators and spinners
 */

const frames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
const c = { reset: '\x1b[0m', cyan: '\x1b[36m', green: '\x1b[32m', magenta: '\x1b[35m' };

class Spinner {
  private interval: NodeJS.Timeout | null = null;
  private frame = 0;
  private text: string;
  
  constructor(text: string = 'Loading') { this.text = text; }
  
  start(): this {
    process.stdout.write('\x1b[?25l'); // Hide cursor
    this.interval = setInterval(() => {
      process.stdout.write(`\r${c.cyan}${frames[this.frame]}${c.reset} ${this.text}`);
      this.frame = (this.frame + 1) % frames.length;
    }, 80);
    return this;
  }
  
  stop(success = true): void {
    if (this.interval) clearInterval(this.interval);
    process.stdout.write('\x1b[?25h'); // Show cursor
    const icon = success ? `${c.green}✓${c.reset}` : `\x1b[31m✗\x1b[0m`;
    console.log(`\r${icon} ${this.text}`);
  }
  
  update(text: string): void { this.text = text; }
}

export { Spinner };

// CLI demo
if (process.argv[1]?.includes('sky-spinner')) {
  const args = process.argv.slice(2);
  
  if (args.includes('--version') || args.includes('-V')) {
    console.log('sky-spinner v1.0.0');
    process.exit(0);
  }
  
  if (args.includes('--help') || args.includes('-h')) {
    console.log(`\n${c.magenta}⠋ sky-spinner${c.reset}\n\nUsage:\n  sky-spinner <text> [--time MS]\n\nExample:\n  sky-spinner "Building..." --time 3000\n\nLibrary:\n  import { Spinner } from 'skylily-spinner';\n  const s = new Spinner('Loading').start();\n  s.stop();\n`);
    process.exit(0);
  }
  
  const timeIdx = args.indexOf('--time');
  const time = timeIdx >= 0 ? parseInt(args[timeIdx + 1]) : 2000;
  const text = args.filter(a => !a.startsWith('-') && a !== args[timeIdx + 1]).join(' ') || 'Processing';
  
  const spinner = new Spinner(text).start();
  setTimeout(() => spinner.stop(), time);
}
