import fs from 'fs';
import path from 'path';
import { DIRECTORIES } from './config/constants';
import { readFile } from './utils/readFile';
import type { RenderContextType, Renderer } from './Renderer';

async function generateErrorDocuments(props: {
  config: Record<string, unknown>;
  renderer: Renderer;
}) {
  const { config, renderer } = props;

  const templateFile = path.join(DIRECTORIES.TEMPLATES, '_404.hbs');
  const content = (await readFile(templateFile)) as string;

  fs.writeFileSync(
    path.join(DIRECTORIES.BUILD, '404.html'),
    renderer.render({
      content,
      head: {
        title: config.errorDocument404Title || '404',
      },
    } satisfies RenderContextType),
  );
}

export { generateErrorDocuments };
