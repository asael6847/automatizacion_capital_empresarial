/* eslint-env node */
module.exports = {
    root: true,
    parser: '@typescript-eslint/parser',
    parserOptions: {
        ecmaVersion: 2022,
        sourceType: 'module',
        project: './tsconfig.json',
    },
    plugins: ['@typescript-eslint', 'import'],
    extends: ['eslint:recommended', 'plugin:@typescript-eslint/recommended', 'prettier'],
    env: {
        node: true,
        es2022: true,
    },
    rules: {
        // El patrón Screenplay prohíbe el acceso directo al driver desde los tests.
        // Estas reglas refuerzan la disciplina del DSL.
        'no-restricted-syntax': [
            'error',
            {
                selector:
                    "MemberExpression[object.name='page'][property.name=/^(click|fill|locator|goto|type|press)$/]",
                message:
                    'No uses page.* directo en tests. Usa el DSL de Screenplay (Click, Enter, Navigate, etc.).',
            },
        ],
        '@typescript-eslint/no-explicit-any': 'error',
        '@typescript-eslint/explicit-function-return-type': 'off',
        '@typescript-eslint/no-unused-vars': [
            'error',
            { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
        ],
        'import/order': [
            'warn',
            {
                groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
                'newlines-between': 'always',
                alphabetize: { order: 'asc', caseInsensitive: true },
            },
        ],
    },
    overrides: [
        {
            // Los scripts exploratorios sí pueden tocar la page directamente.
            files: ['scripts/**/*.ts'],
            rules: {
                'no-restricted-syntax': 'off',
                'no-console': 'off',
            },
        },
        {
            // La regresión visual necesita el `page` para toHaveScreenshot.
            files: ['tests/visual/**/*.ts'],
            rules: {
                'no-restricted-syntax': 'off',
            },
        },
    ],
    ignorePatterns: [
        'node_modules/',
        'reports/',
        'test-results/',
        'playwright-report/',
        '*.cjs',
        '*.js',
    ],
};
