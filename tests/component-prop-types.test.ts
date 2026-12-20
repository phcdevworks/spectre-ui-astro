import { readdirSync } from 'node:fs'
import { basename, resolve } from 'node:path'

import ts from 'typescript'
import { describe, expect, it } from 'vitest'

// Type-checks a consumer file against the built dist/index.d.ts, the way a
// site's `astro check` sees this package from node_modules.

const repoRoot = resolve(import.meta.dirname, '..')
const distIndex = resolve(repoRoot, 'dist/index.d.ts')
const distDir = resolve(repoRoot, 'dist')
const fixturePath = resolve(repoRoot, '__consumer__.ts')

const componentNames = readdirSync(resolve(repoRoot, 'src/components'))
  .filter((entry) => entry.endsWith('.astro'))
  .map((entry) => basename(entry, '.astro'))

function diagnose(source: string): string[] {
  const options: ts.CompilerOptions = {
    strict: true,
    noEmit: true,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    target: ts.ScriptTarget.ES2022,
    types: [],
    paths: { '@phcdevworks/spectre-ui-astro': [distIndex] }
  }
  const host = ts.createCompilerHost(options)
  const readFile = host.readFile.bind(host)
  const fileExists = host.fileExists.bind(host)
  host.readFile = (file) => (file === fixturePath ? source : readFile(file))
  host.fileExists = (file) => file === fixturePath || fileExists(file)
  const program = ts.createProgram([fixturePath], options, host)
  // Astro's own declarations only check inside its ambient setup, so only
  // the fixture and this package's dist are held to zero errors.
  return ts
    .getPreEmitDiagnostics(program)
    .filter((d) => !d.file || d.file.fileName === fixturePath || d.file.fileName.startsWith(distDir))
    .map((d) => {
      const where = d.file ? `${basename(d.file.fileName)}: ` : ''
      return where + ts.flattenDiagnosticMessageText(d.messageText, '\n')
    })
}

// Each test builds a full TypeScript program, which can pass Vitest's 5s
// default on a loaded machine.
describe('component prop types for consumers', { timeout: 30_000 }, () => {
  it('ships every generated declaration free of type errors', () => {
    const imports = componentNames.join(', ')
    expect(
      diagnose(`import { ${imports} } from '@phcdevworks/spectre-ui-astro'\nvoid [${imports}]\n`)
    ).toEqual([])
  })

  it('types every component by its props instead of as an untyped module', () => {
    const checks = componentNames
      .map(
        (name) =>
          `type ${name}Check = Parameters<typeof import('@phcdevworks/spectre-ui-astro').${name}>[0] extends import('@phcdevworks/spectre-ui-astro').${name}Props ? true : never\n` +
          `const ${name}Ok: ${name}Check = true\nvoid ${name}Ok`
      )
      .join('\n')
    expect(diagnose(checks)).toEqual([])
  })

  it('accepts valid recipe props and rejects invalid ones', () => {
    const source = `
import { SpStack, SpGrid, SpButton, SpContainer, SpIconBox, SpListGroup, SpSection, SpSurface, SpText } from '@phcdevworks/spectre-ui-astro'
SpStack({ gap: 'md', 'data-x': '1' })
SpStack({ gap: 'xxs' })
SpStack({ as: 'article' })
SpStack({ as: 'aside' })
SpGrid({ as: 'article' })
SpGrid({ as: 'aside' })
SpGrid({ as: 'nav' })
// @ts-expect-error SpStack does not render as main
SpStack({ as: 'main' })
// @ts-expect-error SpGrid does not render as main
SpGrid({ as: 'main' })
SpContainer({ maxWidth: 'prose', align: 'start', class: 'x' })
SpListGroup({ inset: 'none' })
SpSurface({ gradient: 'action' })
SpSurface({ gradient: 'wash' })
SpSection({ background: 'wash' })
SpButton({ variant: 'cta', flat: true })
SpIconBox({ variant: 'brand' })
SpText({ variant: 'onGradientAction' })
// @ts-expect-error StackGap has no huge
SpStack({ gap: 'huge' })
// @ts-expect-error ContainerAlign has no end
SpContainer({ align: 'end' })
// @ts-expect-error SectionBackground has no hero
SpSection({ background: 'hero' })
// @ts-expect-error unknown button variant
SpButton({ variant: 'nope' })
`
    expect(diagnose(source)).toEqual([])
  })
})
