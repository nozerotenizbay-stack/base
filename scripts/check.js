const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '..')
const required = ['README.md', 'LICENSE', '.gitignore', 'CONTRIBUTING.md', 'package.json']

let failed = false

function ok(message) {
  console.log(`  OK   ${message}`)
}

function fail(message) {
  console.error(`  FAIL ${message}`)
  failed = true
}

console.log('Обязательные файлы:')
for (const file of required) {
  if (fs.existsSync(path.join(root, file))) ok(file)
  else fail(`${file} отсутствует`)
}

console.log('Валидность JSON:')
for (const file of ['package.json']) {
  try {
    JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'))
    ok(file)
  } catch (error) {
    fail(`${file}: ${error.message}`)
  }
}

if (failed) {
  console.error('\nПроверка не пройдена')
  process.exit(1)
}

console.log('\nВсё в порядке')
