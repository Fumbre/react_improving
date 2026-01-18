import Generator from 'yeoman-generator';
import path from 'path';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default class extends Generator {
  constructor(args, opts) {
    super(args, opts);

    this.argument('componentName', {
      type: String,
      required: true,
      description: 'Component name'
    });
  }


  writing() {
    const componentName = this.options.componentName.toLowerCase();

    const isDir = this.options._[1] || null;
    console.log(this.options)
    const componentFLUName = componentName.substring(0, 1).toUpperCase() + this.options.componentName.substring(1);

    const outputDir = isDir ? path.join('src', 'shared', isDir, componentFLUName) : path.join('src', 'shared', componentFLUName);

    // Paths for templates
    const templatePath = (file) => path.join(__dirname, 'templates', file);
    const destPath = (file) => path.join(outputDir, file.replace('.tpl', ''))

    this.fs.copyTpl(
      templatePath('Component.tsx.tpl'),
      destPath(`${componentFLUName}.tsx`),
      { componentName, componentFLUName }
    );

    this.fs.copy(
      templatePath('styles.css.tpl'),
      destPath(`${componentName}.css`)
    );

    this.fs.copyTpl(
      templatePath('index.ts.tpl'),
      destPath(`index.ts`),
      { componentFLUName }
    );

  }
};