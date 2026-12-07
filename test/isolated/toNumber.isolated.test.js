// Isolated unit tests. isObject.js and isSymbol.js are replaced with stubs through esmock,
// so the tests control which branch of toNumber.js runs.
import { expect } from 'chai'
import esmock from 'esmock'

const loadToNumber = ({ isObject = () => false, isSymbol = () => false } = {}) =>
  esmock('../../src/toNumber.js', {
    '../../src/isObject.js': isObject,
    '../../src/isSymbol.js': isSymbol
  })

describe('toNumber: isolated unit tests with isObject and isSymbol stubbed', () => {
  it('returns NaN when isSymbol reports a symbol', async () => {
    const toNumber = await loadToNumber({ isSymbol: () => true })
    expect(toNumber('5')).to.be.NaN
  })

  it('calls valueOf when isObject reports an object', async () => {
    const toNumber = await loadToNumber({ isObject: (v) => typeof v === 'object' && v !== null })
    expect(toNumber({ valueOf: () => '42' })).to.equal(42)
  })

  it('converts a plain string when both checks return false', async () => {
    const toNumber = await loadToNumber()
    expect(toNumber(' 4.5 ')).to.equal(4.5)
  })

  it('does not call the checks for a number input', async () => {
    let calls = 0
    const spy = () => { calls++; return false }
    const toNumber = await loadToNumber({ isObject: spy, isSymbol: spy })
    expect(toNumber(7)).to.equal(7)
    expect(calls).to.equal(0)
  })
})
