import fs from 'node:fs/promises';
import postcss from 'postcss';
const file='components/cloned/styles/Work.css';
const root=postcss.parse(await fs.readFile(file,'utf8'));
for(const media of [...root.nodes]) {
  const previous=media.prev();
  if(media.type==='atrule' && media.name==='media' && previous?.type==='atrule' && previous.name==='media' && previous.params===media.params) {
    previous.append(...media.nodes);media.remove();
  }
}
await fs.writeFile(file,root.toString());
