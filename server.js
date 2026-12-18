import express from 'express';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { Octokit } from '@octokit/rest';
import { familyPage } from './family-page.js';
import { doryPage, doryManifest, GALAXY_VERSION } from './dory-page.js';
import { FEED_PATH, SUPABASE_FEED_PATH, feedFromSupabase, feedText, shownRows, teeInbox } from './feed-supabase.js';

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GITHUB_OWNER = process.env.GITHUB_OWNER;
const GITHUB_REPO = process.env.GITHUB_REPO;
const API_KEYS = process.env.API_KEYS?.split(',').map(k => k.trim()) || [];

if (!GITHUB_TOKEN || !GITHUB_OWNER || !GITHUB_REPO) {
  console.error('Missing required env vars: GITHUB_TOKEN, GITHUB_OWNER, GITHUB_REPO');
  process.exit(1);
}
if (API_KEYS.length === 0) {
  console.error('Missing required env var: API_KEYS');
  process.exit(1);
}

const octokit = new Octokit({ auth: GITHUB_TOKEN });

async function getFileContent(path) {
  const response = await octokit.repos.getContent({
    owner: GITHUB_OWNER,
    repo: GITHUB_REPO,
    path,
  });
  if (Array.isArray(response.data) || response.data.type !== 'file') {
    throw new Error(`${path} is not a file`);
  }
  return Buffer.from(response.data.content, 'base64').toString('utf-8');
}

async function writeFileContent(path, content, message) {
  // Get current SHA if file exists (required for updates)
  let sha;
  try {
    const existing = await octokit.repos.getContent({
      owner: GITHUB_OWNER, repo: GITHUB_REPO, path,
    });
    if (!Array.isArray(existing.data)) sha = existing.data.sha;
  } catch {
    // File doesn't exist yet — that's fine, sha stays undefined
  }

  await octokit.repos.createOrUpdateFileContents({
    owner: GITHUB_OWNER,
    repo: GITHUB_REPO,
    path,
    message: message || `vault: update ${path}`,
    content: Buffer.from(content).toString('base64'),
    ...(sha ? { sha } : {}),
  });
}

async function listAllMarkdownFiles(dir = '') {
  const response = await octokit.repos.getContent({
    owner: GITHUB_OWNER,
    repo: GITHUB_REPO,
    path: dir,
  });
  const items = Array.isArray(response.data) ? response.data : [response.data];
  const files = [];
  for (const item of items) {
    // Skip raw artifact directories — they hold PDFs/spreadsheets, not markdown context
    if (item.type === 'dir' && item.name === 'files') continue;
    if (item.type === 'file' && item.name.endsWith('.md')) {
      files.push(item.path);
    } else if (item.type === 'dir') {
      const subFiles = await listAllMarkdownFiles(item.path);
      files.push(...subFiles);
    }
  }
  return files;
}

function createMCPServer() {
  const server = new Server(
    { name: 'galaxy-vault', version: '1.0.0' },
    { capabilities: { tools: {} } }
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: [
      {
        name: 'read_file',
        description: 'Read a specific file from the Galaxy vault by path (e.g. "reference/current-week.md", "context/family.md")',
        inputSchema: {
          type: 'object',
          properties: {
            path: { type: 'string' }
          },
          required: ['path']
        }
      },
      {
        name: 'list_files',
        description: 'List all markdown files in the Galaxy vault',
        inputSchema: { type: 'object', properties: {} }
      },
      {
        name: 'search_vault',
        description: 'Search all vault files for a keyword or phrase. Returns matching file paths and relevant lines.',
        inputSchema: {
          type: 'object',
          properties: {
            query: { type: 'string' }
          },
          required: ['query']
        }
      },
      {
        name: 'get_schedule',
        description: 'Get this week\'s schedule. Returns current-week.md plus summer-2026-schedule.md.',
        inputSchema: { type: 'object', properties: {} }
      },
      {
        name: 'get_context',
        description: 'Load Galaxy context files. Pass specific names (family, self, home, arya, raya, courtney, finances) or omit for all.',
        inputSchema: {
          type: 'object',
          properties: {
            files: {
              type: 'array',
              items: { type: 'string' }
            }
          }
        }
      },
      {
        name: 'write_file',
        description: 'Create or overwrite a vault file. Use for updating context files like current-week.md, or creating new reference files.',
        inputSchema: {
          type: 'object',
          properties: {
            path: { type: 'string', description: 'File path relative to vault root, e.g. "reference/current-week.md"' },
            content: { type: 'string', description: 'Full file content' },
            message: { type: 'string', description: 'Optional commit message' }
          },
          required: ['path', 'content']
        }
      },
      {
        name: 'append_to_file',
        description: 'Append text to an existing vault file. Use for adding to running logs, inbox entries, or weekly summaries.',
        inputSchema: {
          type: 'object',
          properties: {
            path: { type: 'string', description: 'File path relative to vault root' },
            content: { type: 'string', description: 'Text to append' },
            message: { type: 'string', description: 'Optional commit message' }
          },
          required: ['path', 'content']
        }
      },
      {
        name: 'create_inbox_entry',
        description: 'Drop a new note into the Galaxy inbox. Use for capturing quick thoughts, tasks, or information on the go.',
        inputSchema: {
          type: 'object',
          properties: {
            content: { type: 'string', description: 'The note content' },
            filename: { type: 'string', description: 'Optional filename (without extension). Defaults to current timestamp.' }
          },
          required: ['content']
        }
      }
    ]
  }));

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;

    try {
      if (name === 'read_file') {
        if (feedFromSupabase(args.path)) {      // Supabase version of her feed (12/4, two versions since 12/8): see feed-supabase.js
          const rows = shownRows();
          rows.catch(() => {});
          const content = await feedText(await getFileContent(FEED_PATH), rows);
          return { content: [{ type: 'text', text: content }] };
        }
        const content = await getFileContent(args.path === SUPABASE_FEED_PATH ? FEED_PATH : args.path);   // Supabase off: today's copy
        return { content: [{ type: 'text', text: content }] };
      }

      if (name === 'list_files') {
        const files = await listAllMarkdownFiles();
        return { content: [{ type: 'text', text: files.join('\n') }] };
      }

      if (name === 'search_vault') {
        const files = await listAllMarkdownFiles();
        const results = [];
        await Promise.all(
          files.map(async (filePath) => {
            try {
              const content = await getFileContent(filePath);
              if (content.toLowerCase().includes(args.query.toLowerCase())) {
                const matchingLines = content
                  .split('\n')
                  .filter(l => l.toLowerCase().includes(args.query.toLowerCase()))
                  .slice(0, 4)
                  .join('\n');
                results.push(`### ${filePath}\n${matchingLines}`);
              }
            } catch {
              // skip unreadable files
            }
          })
        );
        return {
          content: [{
            type: 'text',
            text: results.length ? results.join('\n\n') : 'No matches found.'
          }]
        };
      }

      if (name === 'get_schedule') {
        const [currentWeek, summer] = await Promise.all([
          getFileContent('reference/current-week.md').catch(() => '(current-week.md not found)'),
          getFileContent('reference/summer-2026-schedule.md').catch(() => '(summer schedule not found)'),
        ]);
        return {
          content: [{
            type: 'text',
            text: `# Current Week\n\n${currentWeek}\n\n---\n\n# Summer 2026 Schedule\n\n${summer}`
          }]
        };
      }

      if (name === 'get_context') {
        const contextNames = args.files?.length
          ? args.files
          : ['family', 'self', 'home', 'arya', 'raya', 'courtney'];

        const parts = await Promise.all(
          contextNames.map(async (f) => {
            const content = await getFileContent(`context/${f}.md`)
              .catch(() => `(context/${f}.md not found)`);
            return `# ${f}\n\n${content}`;
          })
        );
        return { content: [{ type: 'text', text: parts.join('\n\n---\n\n') }] };
      }

      if (name === 'write_file') {
        await writeFileContent(args.path, args.content, args.message);
        return { content: [{ type: 'text', text: `Written: ${args.path}` }] };
      }

      if (name === 'append_to_file') {
        const existing = await getFileContent(args.path).catch(() => '');
        const newContent = existing
          ? `${existing.trimEnd()}\n\n${args.content}`
          : args.content;
        await writeFileContent(args.path, newContent, args.message || `vault: append to ${args.path}`);
        return { content: [{ type: 'text', text: `Appended to: ${args.path}` }] };
      }

      if (name === 'create_inbox_entry') {
        const now = new Date();
        const timestamp = now.toISOString().replace(/[:.]/g, '-').slice(0, 19);
        const filename = args.filename
          ? `inbox/${args.filename}.md`
          : `inbox/${timestamp}.md`;
        await writeFileContent(filename, args.content, `vault: inbox entry ${timestamp}`);
        await teeInbox(args.filename, args.content);              // Supabase feed test: her taps land there instantly too
        return { content: [{ type: 'text', text: `Inbox entry created: ${filename}` }] };
      }

      throw new Error(`Unknown tool: ${name}`);
    } catch (err) {
      return {
        content: [{ type: 'text', text: `Error: ${err.message}` }],
        isError: true
      };
    }
  });

  return server;
}

const app = express();
app.use(express.json());

// Health check + OpenAPI schema must be before auth middleware
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Vinod's Galaxy page (12/5). Public URL, but it shows nothing until he signs in to Supabase; the database decides
// what he sees. Uses the PUBLISHABLE key only (SUPABASE_PUBLISHABLE_KEY in Vercel), never the secret one.
// Dory's feed (12/17): Priya's and Vinod's own cards; the database decides who sees which. Publishable key only.
// Galaxy app (12/17, Priya: this app is Galaxy). /dory serves the same page; sign-in links return there until /galaxy is on Supabase's allowed list.
app.get(['/galaxy', '/dory'], (req, res) => {
  res.set('Cache-Control', 'no-store').type('html')
     .send(doryPage(process.env.SUPABASE_URL || '', process.env.SUPABASE_PUBLISHABLE_KEY || ''));
});
app.get(['/galaxy/version', '/dory/version'], (req, res) => res.set('Cache-Control', 'no-store').type('text').send(GALAXY_VERSION));
app.get(['/galaxy.webmanifest', '/dory.webmanifest'], (req, res) => res.type('application/manifest+json').send(doryManifest));

app.get('/family', (req, res) => {
  res.set('Cache-Control', 'no-store').type('html')
     .send(familyPage(process.env.SUPABASE_URL || '', process.env.SUPABASE_PUBLISHABLE_KEY || ''));
});

// Auth middleware — accepts Bearer header OR ?key= query param
app.use((req, res, next) => {
  if (req.path === '/openapi.json') return next();

  const queryKey = req.query.key;
  const auth = req.headers.authorization;
  const token = queryKey || (auth?.startsWith('Bearer ') ? auth.slice(7) : null);
  if (!token || !API_KEYS.includes(token)) {
    return res.status(401).json({ error: 'Invalid or missing API key' });
  }
  next();
});

// Health check + OpenAPI schema — no auth required
app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/openapi.json', (req, res) => {
  const base = `https://${req.get('host')}`;
  res.json({
    openapi: '3.1.0',
    info: { title: 'Galaxy Vault API', version: '1.0.0' },
    servers: [{ url: base }],
    paths: {
      '/api/read_file': {
        post: {
          operationId: 'read_file',
          summary: 'Read a vault file by path',
          requestBody: {
            required: true,
            content: { 'application/json': { schema: { type: 'object', properties: { path: { type: 'string' } }, required: ['path'] } } }
          },
          responses: { '200': { description: 'File contents' } }
        }
      },
      '/api/list_files': {
        post: {
          operationId: 'list_files',
          summary: 'List all markdown files in the vault',
          requestBody: { required: false, content: { 'application/json': { schema: { type: 'object', properties: {} } } } },
          responses: { '200': { description: 'File list' } }
        }
      },
      '/api/search_vault': {
        post: {
          operationId: 'search_vault',
          summary: 'Search vault files for a keyword',
          requestBody: {
            required: true,
            content: { 'application/json': { schema: { type: 'object', properties: { query: { type: 'string' } }, required: ['query'] } } }
          },
          responses: { '200': { description: 'Matching files and lines' } }
        }
      },
      '/api/get_schedule': {
        post: {
          operationId: 'get_schedule',
          summary: "Get this week's schedule",
          requestBody: { required: false, content: { 'application/json': { schema: { type: 'object', properties: {} } } } },
          responses: { '200': { description: 'Current week schedule' } }
        }
      },
      '/api/get_context': {
        post: {
          operationId: 'get_context',
          summary: 'Load Galaxy context files',
          requestBody: {
            required: false,
            content: { 'application/json': { schema: { type: 'object', properties: { files: { type: 'array', items: { type: 'string' } } } } } }
          },
          responses: { '200': { description: 'Context file contents' } }
        }
      }
    },
    components: {
      schemas: {},
      securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer' } }
    },
    security: [{ bearerAuth: [] }]
  });
});

// REST endpoints for ChatGPT Custom Actions (same logic as MCP tools)
async function handleToolCall(name, args) {
  if (name === 'read_file') {
    return await getFileContent(args.path);
  }
  if (name === 'list_files') {
    const files = await listAllMarkdownFiles();
    return files.join('\n');
  }
  if (name === 'search_vault') {
    const files = await listAllMarkdownFiles();
    const results = [];
    await Promise.all(
      files.map(async (filePath) => {
        try {
          const content = await getFileContent(filePath);
          if (content.toLowerCase().includes(args.query.toLowerCase())) {
            const matchingLines = content
              .split('\n')
              .filter(l => l.toLowerCase().includes(args.query.toLowerCase()))
              .slice(0, 4)
              .join('\n');
            results.push(`### ${filePath}\n${matchingLines}`);
          }
        } catch { /* skip */ }
      })
    );
    return results.length ? results.join('\n\n') : 'No matches found.';
  }
  if (name === 'get_schedule') {
    const [currentWeek, summer] = await Promise.all([
      getFileContent('reference/current-week.md').catch(() => '(not found)'),
      getFileContent('reference/summer-2026-schedule.md').catch(() => '(not found)'),
    ]);
    return `# Current Week\n\n${currentWeek}\n\n---\n\n# Summer 2026 Schedule\n\n${summer}`;
  }
  if (name === 'get_context') {
    const contextNames = args.files?.length
      ? args.files
      : ['family', 'self', 'home', 'arya', 'raya', 'courtney'];
    const parts = await Promise.all(
      contextNames.map(async (f) => {
        const content = await getFileContent(`context/${f}.md`).catch(() => `(not found)`);
        return `# ${f}\n\n${content}`;
      })
    );
    return parts.join('\n\n---\n\n');
  }
  throw new Error(`Unknown tool: ${name}`);
}

for (const tool of ['read_file', 'list_files', 'search_vault', 'get_schedule', 'get_context']) {
  app.post(`/api/${tool}`, async (req, res) => {
    try {
      const result = await handleToolCall(tool, req.body || {});
      res.json({ result });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
}

// Stateless MCP endpoint — each request spins up its own server instance
app.post('/mcp', async (req, res) => {
  const server = createMCPServer();
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined, // stateless mode
  });
  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
  res.on('close', () => server.close());
});

// Only bind a port when running locally (not on Vercel)
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Galaxy MCP server running on port ${PORT}`);
  });
}

export default app;
