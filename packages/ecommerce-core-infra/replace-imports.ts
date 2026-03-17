import { Project, SyntaxKind } from 'ts-morph';
import { resolve, relative, dirname } from 'path';
import {glob} from 'glob';

// Paths from tsconfig.json
const pathsMap: { [key: string]: string } = {
  '@tot/core/domain/rest':'./src/domain',
  '@tot/core/domain/graph':'./src/g-domain',
  '@tot/core/rest':'./src/application',
  '@tot/core/rest/types':'./src/application/types',
  '@tot/core/graph':'./src/g-application',
  '@tot/core/graph/types':'./src/g-application/types',
};

function replaceImports(filePath: string, project: Project) {
  const sourceFile = project.getSourceFileOrThrow(filePath);

  sourceFile.forEachDescendant(node => {
    if (node.getKind() === SyntaxKind.ImportDeclaration) {
      const importDecl = node.asKindOrThrow(SyntaxKind.ImportDeclaration);
      const moduleSpecifier = importDecl.getModuleSpecifierValue();

      for (const [alias, targetPath] of Object.entries(pathsMap)) {
        if (moduleSpecifier.startsWith(alias)) {
          const absoluteTarget = resolve(targetPath);
          const relativePath = relative(dirname(filePath), absoluteTarget).replace(/\\/g, '/');

          // Update the import
          importDecl.setModuleSpecifier(
            moduleSpecifier.replace(alias, relativePath.startsWith('.') ? relativePath : `./${relativePath}`),
          );
          break;
        }
      }
    }
  });

  sourceFile.saveSync();
}

// Initialize ts-morph project
const project = new Project({
  tsConfigFilePath: resolve('tsconfig.json'),
});

// Find all .ts and .tsx files
const files = glob.sync('src/**/*.{ts,tsx}');

files.forEach(file => {
  replaceImports(resolve(file), project);
});

console.log('Imports replaced successfully.');
