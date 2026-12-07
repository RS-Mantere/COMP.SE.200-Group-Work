import { expect } from 'chai'
import filter from '../src/filter.js'

// Oracle: JSDoc of src/filter.js ("Returns the new filtered array").
describe('filter: unit tests', () => {
  it('returns objects that match, as in the JSDoc example', () => {
    const users = [
      { user: 'barney', active: true },
      { user: 'fred', active: false }
    ]
    expect(filter(users, ({ active }) => active)).to.deep.equal([users[0]])
  })

  it('filters products by price', () => {
    const products = [{ price: 2 }, { price: 8 }, { price: 4 }]
    expect(filter(products, (p) => p.price < 5)).to.deep.equal([{ price: 2 }, { price: 4 }])
  })

  it('removes an item from the cart', () => {
    const cart = [{ id: 1 }, { id: 2 }]
    expect(filter(cart, (item) => item.id !== 1)).to.deep.equal([{ id: 2 }])
  })

  it('returns an empty array when nothing matches', () => {
    expect(filter([1, 2, 3], () => false)).to.deep.equal([])
  })

  it('returns an empty array for an empty input', () => {
    expect(filter([], () => true)).to.deep.equal([])
  })

  it('returns an empty array for null', () => {
    expect(filter(null, () => true)).to.deep.equal([])
  })

  it('returns a new array and does not mutate the input', () => {
    const arr = [1, 2, 3]
    const result = filter(arr, () => true)
    expect(result).to.not.equal(arr)
    expect(arr).to.deep.equal([1, 2, 3])
  })

  it('passes value, index and array to the predicate', () => {
    const arr = ['a']
    const args = []
    filter(arr, (...a) => { args.push(a); return true })
    expect(args).to.deep.equal([['a', 0, arr]])
  })
})
