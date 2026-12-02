/** Tiny argument parser: positional values plus --name value / --flag. */
export function parseArgs(argv: string[]): { pos: string[]; opts: Record<string, string> } {
  const pos: string[] = [];
  const opts: Record<string, string> = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i] as string;
    if (a.startsWith('--')) {
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith('--')) {
        opts[a.slice(2)] = next;
        i++;
      } else opts[a.slice(2)] = 'true';
    } else pos.push(a);
  }
  return { pos, opts };
}
