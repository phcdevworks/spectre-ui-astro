import { readdir, readFile, writeFile } from 'node:fs/promises';
import { basename, resolve } from 'node:path';
import ts from 'typescript';

// A consumer's `astro check` types a `.astro` module inside node_modules as
// an untyped component, so dist/index.d.ts re-exporting from `.astro` files
// checks no props. This emits a declaration per component in Astro's own
// `(_props: Props) => any` shape and points the root types at it.

const root = process.cwd();
const srcDir = resolve(root, 'src/components');
const distDir = resolve(root, 'dist/components');
const indexDtsPath = resolve(root, 'dist/index.d.ts');

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---/;
const PROPS_CAST = /Astro\.props as ([A-Za-z_$][\w$]*)/;

function emitSharedDeclarations(sharedFiles: string[]): void {
  const program = ts.createProgram(sharedFiles, {
    declaration: true,
    emitDeclarationOnly: true,
    outDir: distDir,
    rootDir: srcDir,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    target: ts.ScriptTarget.ES2020,
    allowImportingTsExtensions: true,
    strict: true,
    skipLibCheck: true,
    types: []
  });
  const result = program.emit();
  const errors = ts
    .getPreEmitDiagnostics(program)
    .concat(result.diagnostics)
    .filter((d) => d.category === ts.DiagnosticCategory.Error);
  if (errors.length > 0) {
    throw new Error(
      ts.formatDiagnosticsWithColorAndContext(errors, {
        getCanonicalFileName: (f) => f,
        getCurrentDirectory: () => root,
        getNewLine: () => '\n'
      })
    );
  }
}

function collectIdentifiers(node: ts.Node, into: Set<string>): void {
  if (ts.isIdentifier(node)) into.add(node.text);
  ts.forEachChild(node, (child) => collectIdentifiers(child, into));
}

function isTypeDeclaration(
  statement: ts.Statement
): statement is ts.InterfaceDeclaration | ts.TypeAliasDeclaration {
  return ts.isInterfaceDeclaration(statement) || ts.isTypeAliasDeclaration(statement);
}

function buildComponentDeclaration(name: string, frontmatter: string): string {
  const propsName = frontmatter.match(PROPS_CAST)?.[1];
  if (!propsName) throw new Error(`${name}.astro has no \`Astro.props as <Props>\` cast.`);

  const source = ts.createSourceFile(`${name}.ts`, frontmatter, ts.ScriptTarget.Latest, true);
  const declarations = source.statements.filter(isTypeDeclaration);

  const referenced = new Set<string>();
  for (const declaration of declarations) collectIdentifiers(declaration, referenced);
  referenced.add(propsName);

  const imports: string[] = [];
  for (const statement of source.statements) {
    if (!ts.isImportDeclaration(statement)) continue;
    const bindings = statement.importClause?.namedBindings;
    if (!bindings || !ts.isNamedImports(bindings)) continue;
    const kept = bindings.elements
      .filter((element) => referenced.has(element.name.text))
      .map((element) =>
        element.propertyName
          ? `${element.propertyName.text} as ${element.name.text}`
          : element.name.text
      );
    if (kept.length === 0) continue;
    const specifier = (statement.moduleSpecifier as ts.StringLiteral).text.replace(/\.ts$/, '');
    imports.push(`import type { ${kept.join(', ')} } from ${JSON.stringify(specifier)};`);
  }

  const localNames = new Set(declarations.map((d) => d.name.text));
  const body = declarations.map((d) => {
    const text = d.getText(source);
    return text.startsWith('export ') ? text : `export ${text}`;
  });
  const propsExport = localNames.has(propsName) ? [] : [`export type { ${propsName} };`];

  return [
    ...imports,
    '',
    ...body,
    ...propsExport,
    '',
    `declare function ${name}(_props: ${propsName}): any;`,
    `export default ${name};`,
    ''
  ].join('\n');
}

async function main(): Promise<void> {
  const entries = await readdir(srcDir);
  const sharedFiles = entries
    .filter((entry) => entry.endsWith('.shared.ts'))
    .map((entry) => resolve(srcDir, entry));
  emitSharedDeclarations(sharedFiles);

  const components = entries.filter((entry) => entry.endsWith('.astro'));
  const propsNames = new Map<string, string>();
  for (const entry of components) {
    const name = basename(entry, '.astro');
    const contents = await readFile(resolve(srcDir, entry), 'utf8');
    const frontmatter = contents.match(FRONTMATTER)?.[1] ?? '';
    const propsName = frontmatter.match(PROPS_CAST)?.[1];
    if (propsName) propsNames.set(name, propsName);
    await writeFile(resolve(distDir, `${name}.d.ts`), buildComponentDeclaration(name, frontmatter));
  }

  const indexDts = await readFile(indexDtsPath, 'utf8');
  let rewritten = 0;
  const typedIndex = indexDts.replace(
    /export \{ default as (\w+) \} from "\.\/components\/(\w+)\.astro";/g,
    (_match, exportName: string, file: string) => {
      rewritten += 1;
      const propsName = propsNames.get(file);
      const propsExport = propsName
        ? `\nexport type { ${propsName} as ${exportName}Props } from "./components/${file}.js";`
        : '';
      return `export { default as ${exportName} } from "./components/${file}.js";${propsExport}`;
    }
  );
  if (rewritten !== components.length) {
    throw new Error(
      `dist/index.d.ts re-exports ${rewritten} components but src/components has ${components.length}.`
    );
  }
  await writeFile(indexDtsPath, typedIndex);
}

main().catch((error: unknown) => {
  console.error('Failed to build component prop types:', error);
  process.exit(1);
});
