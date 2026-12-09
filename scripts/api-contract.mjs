import { readFile, writeFile } from 'node:fs/promises'

const contractPath = new URL('../src/api/openapi.json', import.meta.url)
const documentUrl = 'http://localhost:3000/api/docs-json'

function sortKeys(value) {
  if (Array.isArray(value)) {
    return value.map(sortKeys)
  }

  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value)
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([key, entry]) => [key, sortKeys(entry)]),
    )
  }

  return value
}

async function fetchDocument() {
  const response = await fetch(documentUrl)

  if (!response.ok) {
    throw new Error(`OpenAPI request failed with HTTP ${response.status}`)
  }

  return response.json()
}

async function main() {
  const action = process.argv[2]
  const liveDocument = sortKeys(await fetchDocument())

  if (action === 'update') {
    await writeFile(contractPath, `${JSON.stringify(liveDocument, null, 2)}\n`)
    return
  }

  if (action === 'check') {
    const snapshot = sortKeys(JSON.parse(await readFile(contractPath, 'utf8')))

    if (JSON.stringify(snapshot) !== JSON.stringify(liveDocument)) {
      throw new Error(
        'The backend OpenAPI document differs from the checked-in snapshot. Run `pnpm api:update` and review the changes.',
      )
    }

    return
  }

  throw new Error('Expected action "check" or "update".')
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
