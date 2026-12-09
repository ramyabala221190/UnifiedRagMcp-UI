# Enabling angular to read markdown content

npm install ngx-markdown marked --save
npm install --save-dev @types/marked

Add  provideMarkdown() to the providers in app.config.ts

Add MarkdownComponent in the imports of any standalone component using it.

Add  "externalDependencies": ["marked-katex-extension"], to architect.build.options in angular.json

# Below is a short demo of how the app works.

https://github.com/user-attachments/assets/e7926788-33a4-452a-b5d3-6ee9b8c2d9d9




