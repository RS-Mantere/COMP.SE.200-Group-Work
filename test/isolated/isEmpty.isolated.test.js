// Isolated unit tests. The src/ dependencies of isEmpty.js (isArrayLike, isArguments,
// isBuffer, isTypedArray) are replaced with stubs through esmock.
// The .internal helpers are not stubbed, because the assignment states that they work.
import { expect } from 'chai'
import esmock from 'esmock'

const loadIsEmpty = (overrides = {}) =>
  esmock('../../src/isEmpty.js', {
    '../../src/isArrayLike.js': overrides.isArrayLike || (() => false),
    '../../src/isArguments.js': overrides.isArguments || (() => false),
    '../../src/isBuffer.js': overrides.isBuffer || (() => false),
    '../../src/isTypedArray.js': overrides.isTypedArray || (() => false)
  })

describe('isEmpty: isolated unit tests with src dependencies stubbed', () => {
  it('uses length when isArrayLike and isBuffer report a buffer like value', async () => {
    const isEmpty = await loadIsEmpty({ isArrayLike: () => true, isBuffer: () => true })
    expect(isEmpty({ length: 0 })).to.equal(true)
    expect(isEmpty({ length: 2 })).to.equal(false)
  })

  it('uses length when isArrayLike and isTypedArray report a typed array', async () => {
    const isEmpty = await loadIsEmpty({ isArrayLike: () => true, isTypedArray: () => true })
    expect(isEmpty({ length: 0 })).to.equal(true)
  })

  it('uses length when isArrayLike and isArguments report arguments', async () => {
    const isEmpty = await loadIsEmpty({ isArrayLike: () => true, isArguments: () => true })
    expect(isEmpty({ length: 1 })).to.equal(false)
  })

  it('checks own keys when isArrayLike returns false', async () => {
    const isEmpty = await loadIsEmpty()
    expect(isEmpty({ length: 0 })).to.equal(false)
    expect(isEmpty({})).to.equal(true)
  })

  it('returns true for null without calling any dependency', async () => {
    let calls = 0
    const spy = () => { calls++; return false }
    const isEmpty = await loadIsEmpty({ isArrayLike: spy, isArguments: spy, isBuffer: spy, isTypedArray: spy })
    expect(isEmpty(null)).to.equal(true)
    expect(calls).to.equal(0)
  })
})
