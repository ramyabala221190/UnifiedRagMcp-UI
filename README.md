# Enabling angular to read markdown content

npm install ngx-markdown marked --save
npm install --save-dev @types/marked

Add  provideMarkdown() to the providers in app.config.ts

Add MarkdownComponent in the imports of any standalone component using it.

Add  "externalDependencies": ["marked-katex-extension"], to architect.build.options in angular.json

# Below is a short demo of how the app works.

![short demo](docs/rag-mcp-demo.mp4)


