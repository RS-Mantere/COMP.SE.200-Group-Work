import { expect } from 'chai'
import map from '../src/map.js'

// Oracle: JSDoc of src/map.js.
describe('map: unit tests', () => {
  it('squares numbers as in the JSDoc example', () => {
    expect(map([4, 8], (n) => n * n)).to.deep.equal([16, 64])
  })

  it('calculates line prices from cart items', () => {
    const cart = [{ price: 2, qty: 3 }, { price: 1.5, qty: 2 }]
    expect(map(cart, (l) => l.price * l.qty)).to.deep.equal([6, 3])
  })

  it('maps import rows to order data', () => {
    const rows = [{ name: 'Milk', price: '1.20' }]
    expect(map(rows, (r) => ({ name: r.name }))).to.deep.equal([{ name: 'Milk' }])
  })

  it('returns an empty array for an empty input, null and undefined', () => {
    expect(map([], (x) => x)).to.deep.equal([])
    expect(map(null, (x) => x)).to.deep.equal([])
    expect(map(undefined, (x) => x)).to.deep.equal([])
  })

  it('passes value, index and array to the iteratee', () => {
    const arr = ['a', 'b']
    expect(map(arr, (v, i, a) => [v, i, a === arr])).to.deep.equal([['a', 0, true], ['b', 1, true]])
  })

  it('returns a new array and does not mutate the input', () => {
    const arr = [1, 2]
    const result = map(arr, (x) => x * 2)
    expect(result).to.not.equal(arr)
    expect(arr).to.deep.equal([1, 2])
  })
})
