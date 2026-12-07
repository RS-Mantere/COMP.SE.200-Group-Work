import { expect } from 'chai'
import every from '../src/every.js'

// Oracle: JSDoc of src/every.js.
describe('every: unit tests', () => {
  it('returns false when one element fails, as in the JSDoc example', () => {
    expect(every([true, 1, null, 'yes'], Boolean)).to.equal(false)
  })

  it('returns true when all validations pass', () => {
    const checks = [true, true, true]
    expect(every(checks, Boolean)).to.equal(true)
  })

  it('returns true for an empty array', () => {
    expect(every([], Boolean)).to.equal(true)
  })

  it('returns true for null and undefined', () => {
    expect(every(null, Boolean)).to.equal(true)
    expect(every(undefined, Boolean)).to.equal(true)
  })

  it('checks that a product matches all filters', () => {
    const product = { category: 'Dairy', price: 3 }
    const filters = [
      (p) => p.category === 'Dairy',
      (p) => p.price <= 5
    ]
    expect(every(filters, (f) => f(product))).to.equal(true)
  })

  it('stops iterating after the first falsey result', () => {
    let calls = 0
    every([1, 0, 1, 1], (v) => { calls++; return v })
    expect(calls).to.equal(2)
  })

  it('passes value, index and array to the predicate', () => {
    const arr = ['a']
    const args = []
    every(arr, (...a) => { args.push(a); return true })
    expect(args).to.deep.equal([['a', 0, arr]])
  })
})
