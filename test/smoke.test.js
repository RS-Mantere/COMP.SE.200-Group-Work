import { expect } from 'chai'
import add from '../src/add.js'

// Smoke test: checks that Mocha, Chai and ES module imports from src/ work.
// It is the entry criterion from the Part 1 test plan, not a real test of add.js.
describe('Smoke test: test environment works', () => {
  it('imports a library function and runs it', () => {
    expect(add).to.be.a('function')
    expect(add(6, 4)).to.equal(10)
  })
})
