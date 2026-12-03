import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { generateClientSdkVersionTwoPointZero } from '@osdk/generator';
import { OntologyIrToFullMetadataConverter } from '@osdk/generator-converters.ontologyir';

// Same IR conversion and SDK generator used by storage-worktree-ontology.
const { ontology } = JSON.parse(await readFile(new URL('ontology.ir.json', import.meta.url), 'utf8'));
const metadata = OntologyIrToFullMetadataConverter.getFullMetadataFromIr(ontology);
await generateClientSdkVersionTwoPointZero(
  metadata,
  'itonami-worktree-read-test',
  { mkdir, readdir, writeFile },
  fileURLToPath(new URL('sdk', import.meta.url)),
  'module',
);
