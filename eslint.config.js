import * as config from '@lvce-editor/eslint-config'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  ...config.default,
  ...config.recommendedVirtualDom,
  ...config.recommendedActions,
  ...config.recommendedRegex,
  {
    rules: {
      '@cspell/spellchecker': 'off',
      '@typescript-eslint/await-thenable': 'off',
      '@typescript-eslint/prefer-readonly-parameter-types': 'off',
      '@typescript-eslint/only-throw-error': 'off',
    },
  },
  {
    files: ['packages/{e2e,e2e-integration}/**/*.ts'],
    rules: {
      'e2e/no-imports': 'off',
    },
  },
  {
    // Standalone Electron scripts: their console output is the result, they start xdotool by name and their browser callbacks use DOM globals.
    files: ['packages/e2e-integration/scripts/**/*.ts'],
    rules: {
      'no-console': 'off',
      'sonarjs/assertions-in-test-cases': 'off',
      'sonarjs/no-os-command-from-path': 'off',
      'unicorn/isolated-functions': 'off',
    },
  },
  {
    files: ['packages/title-bar-worker/test/**/*.ts'],
    rules: {
      'virtual-dom/no-empty-aria': 'off',
      'virtual-dom/no-object-attribute-values': 'off',
      'virtual-dom/prefer-constants': 'off',
      'virtual-dom/prefer-merge-class-names': 'off',
      'virtual-dom/prefer-state-destructuring': 'off',
    },
  },
  {
    files: [
      'packages/title-bar-worker/src/parts/GetMenuEntries2/GetMenuEntries2.ts',
      'packages/title-bar-worker/src/parts/LoadContent2/LoadContent2.ts',
      'packages/title-bar-worker/src/parts/NativeHostState/NativeHostState.ts',
      'packages/title-bar-worker/src/parts/TitleBarMenuBar/ViewletTitleBarMenuBarSelectIndexRestoreFocus.ts',
    ],
    rules: {
      'virtual-dom/prefer-state-destructuring': 'off',
    },
  },
  {
    files: ['packages/title-bar-worker/src/parts/ToElectronMenuItem/ToElectronMenuItem.ts'],
    rules: {
      'virtual-dom/no-object-attribute-values': 'off',
    },
  },
  {
    files: ['packages/title-bar-worker/src/parts/GetTitleBarMenuBarItemsVirtualDom/GetTitleBarMenuBarItemsVirtualDom.ts'],
    rules: {
      'virtual-dom/valid-child-count': 'off',
    },
  },
  {
    files: ['packages/title-bar-worker/src/parts/GetTitleBarMenuBarVirtualDom/GetTitleBarMenuBarVirtualDom.ts'],
    rules: {
      'virtual-dom/prefer-constants': 'off',
    },
  },
  {
    // The pinned application supplies its own Node runtime.
    files: ['.github/workflows/integration.yml'],
    rules: { 'github-actions/node-version-file': 'off', 'github-actions/on': 'off' },
  },
  {
    // Preserve real DOM input events covered by the migrated application scenarios.
    files: [
      'packages/e2e-integration/src/viewlet.title-bar-view-license.ts',
      'packages/e2e-integration/src/viewlet.title-bar-menu-help-about-closes-menu.ts',
      'packages/e2e-integration/src/viewlet.title-bar-menu-clear-highlight-on-focus-out.ts',
      'packages/e2e-integration/src/viewlet.title-bar-menu-bar-keyboard-navigation.ts',
      'packages/e2e-integration/src/viewlet.title-bar-menu-bar-accessibility.ts',
      'packages/e2e-integration/src/viewlet.title-bar-file-menu-save-disabled.ts',
      'packages/e2e-integration/src/viewlet.title-bar-editor-layout-split-up.ts',
      'packages/e2e-integration/src/viewlet.title-bar-editor-layout-split-right.ts',
      'packages/e2e-integration/src/viewlet.title-bar-editor-layout-split-left.ts',
      'packages/e2e-integration/src/viewlet.title-bar-editor-layout-split-down.ts',
      'packages/e2e-integration/src/viewlet.title-bar-accessibility.ts',
    ],
    rules: { '@typescript-eslint/no-deprecated': 'off' },
  },
])
