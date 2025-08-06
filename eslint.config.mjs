{
  "parser": "@typescript-eslint/parser",
  "parserOptions": {
    "project": "tsconfig.json",
    "sourceType": "module"
  },
  "plugins": ["@typescript-eslint/eslint-plugin"],
  "extends": [
    "plugin:@typescript-eslint/recommended",
    "plugin:prettier/recommended"
  ],
  "root": true,
  "env": {
    "node": true,
    "jest": true
  },
  "ignorePatterns": [".eslintrc.js"],
  "rules": {
    // Estas reglas son comunes y suelen causar problemas, las puedes desactivar
    "@typescript-eslint/interface-name-prefix": "off",
    "@typescript-eslint/explicit-function-return-type": "off",
    "@typescript-eslint/explicit-module-boundary-types": "off",
    "@typescript-eslint/no-explicit-any": "off",
    
    // Estas son reglas de Prettier, ESLint las desactiva para no entrar en conflicto
    "prettier/prettier": "off",

    // Añade aquí cualquier otra regla que quieras desactivar o cambiar a advertencia
    // Por ejemplo, para desactivar la regla de indentación:
    "indent": "off",
    // Para cambiar un error a advertencia:
    "no-unused-vars": ["warn", { "argsIgnorePattern": "^_" }]
  }
}