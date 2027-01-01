/** Browser source graph for third-party notices. The Muse builder wraps the same entry for the client loader. */
export default {
  name: '@deepseek-ai/dsh-muse-code/client',
  entry: 'src/client.tsx',
  platform: 'browser',
  inputOptions: { moduleTypes: { '.css': 'text' } },
} as const
