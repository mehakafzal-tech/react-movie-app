import { spawn } from 'node:child_process'
import { once } from 'node:events'

const port = 3173
const missingKey = process.argv.includes('--missing-key')
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', String(port)], {
  stdio: ['ignore', 'pipe', 'pipe'],
  env: { ...process.env, ...(missingKey ? { OMDB_API_KEY: '' } : {}) },
})
let output = ''
server.stdout.on('data', chunk => { output += chunk.toString() })
server.stderr.on('data', chunk => { output += chunk.toString() })
try {
  const deadline = Date.now() + 30000
  while (!output.includes('Ready') && Date.now() < deadline && server.exitCode === null) {
    await new Promise(resolve => setTimeout(resolve, 200))
  }
  if (!output.includes('Ready')) throw new Error('Server did not start')
  for (const [path, expected] of [
    ['/', 200], ['/auth', 200], ['/favourites', 200], ['/health', 200],
    ['/api/movies?query=x', 400], ['/api/movies?query=Batman', missingKey ? 503 : 200],
    ...(!missingKey ? [['/api/movies?query=zzzznotamovietitle999', 404]] : []),
  ]) {
    const response = await fetch(`http://127.0.0.1:${port}${path}`, { signal: AbortSignal.timeout(60000) })
    const body = await response.text()
    if (process.env.OMDB_API_KEY && body.includes(process.env.OMDB_API_KEY)) {
      throw new Error('An API key appeared in a response')
    }
    console.log(`${path}: ${response.status}${response.status === expected ? ' PASS' : ' FAIL'}`)
    if (response.status !== expected) process.exitCode = 1
    if (path === '/') {
      const correct = missingKey ? body.includes('Movies are unavailable') : body.includes('to favourites')
      console.log(`Homepage content: ${correct ? 'PASS' : 'FAIL'}`)
      if (!correct) process.exitCode = 1
    }
    if (path === '/health') {
      const correct = body.includes(missingKey ? 'Unavailable' : 'Connected')
      console.log(`Health status: ${correct ? 'PASS' : 'FAIL'}`)
      if (!correct) process.exitCode = 1
    }
  }
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
} finally {
  server.kill()
}
