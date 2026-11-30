import { expect } from 'chai'
import reduce from '../src/reduce.js'

// Oracle: JSDoc of src/reduce.js.
describe('reduce: unit tests', () => {
  it('sums an array with an initial value', () => {
    expect(reduce([1, 2], (sum, n) => sum + n, 0)).to.equal(3)
  })

  it('calculates a cart total from line items', () => {
    const cart = [{ price: 4.9, qty: 2 }, { price: 1.5, qty: 1 }]
    const total = reduce(cart, (sum, line) => sum + line.price * line.qty, 0)
    expect(total).to.be.closeTo(11.3, 1e-9)
  })

  it('uses the first element as the accumulator when none is given', () => {
    expect(reduce([5, 1, 2], (sum, n) => sum + n)).to.equal(8)
  })

  it('returns the initial value for an empty array', () => {
    expect(reduce([], (sum, n) => sum + n, 0)).to.equal(0)
  })

  it('returns undefined for an empty array without an initial value', () => {
    expect(reduce([], (sum, n) => sum + n)).to.equal(undefined)
  })

  it('passes accumulator, value, index and collection to the iteratee', () => {
    const arr = ['a']
    const calls = []
    reduce(arr, (acc, value, index, collection) => {
      calls.push([acc, value, index, collection])
      return acc
    }, 'start')
    expect(calls).to.deep.equal([['start', 'a', 0, arr]])
  })

  it('reduces an object as in the JSDoc example', () => {
    const result = reduce({ a: 1, b: 2, c: 1 }, (res, value, key) => {
      (res[value] || (res[value] = [])).push(key)
      return res
    }, {})
    expect(result).to.deep.equal({ 1: ['a', 'c'], 2: ['b'] })
  })

  it('builds an import report that counts error rows', () => {
    const rows = [{ ok: true }, { ok: false }, { ok: false }]
    const report = reduce(rows, (acc, row) => {
      row.ok ? acc.valid++ : acc.errors++
      return acc
    }, { valid: 0, errors: 0 })
    expect(report).to.deep.equal({ valid: 1, errors: 2 })
  })

  it('does not mutate the input array', () => {
    const arr = [1, 2, 3]
    reduce(arr, (sum, n) => sum + n, 0)
    expect(arr).to.deep.equal([1, 2, 3])
  })
})
