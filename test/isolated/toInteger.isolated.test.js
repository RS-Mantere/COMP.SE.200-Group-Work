// Isolated unit tests. toFinite.js is replaced with a stub through esmock,
// so a failure here points to toInteger.js itself and not to toFinite.js or toNumber.js.
import { expect } from 'chai'
import esmock from 'esmock'

// Builds a stub that returns a fixed value and records its arguments.
const makeStub = (returnValue) => {
  const stub = (...args) => { stub.calls.push(args); return returnValue }
  stub.calls = []
  return stub
}

const loadToInteger = (toFiniteStub) =>
  esmock('../../src/toInteger.js', { '../../src/toFinite.js': toFiniteStub })

describe('toInteger: isolated unit tests with toFinite stubbed', () => {
  it('passes the input value to toFinite once', async () => {
    const stub = makeStub(3)
    const toInteger = await loadToInteger(stub)
    toInteger('3.7')
    expect(stub.calls).to.deep.equal([['3.7']])
  })

  it('removes the fraction from a positive result of toFinite', async () => {
    const toInteger = await loadToInteger(makeStub(3.7))
    expect(toInteger('any')).to.equal(3)
  })

  it('removes the fraction toward zero from a negative result of toFinite', async () => {
    const toInteger = await loadToInteger(makeStub(-3.7))
    expect(toInteger('any')).to.equal(-3)
  })

  it('returns an integer result of toFinite unchanged', async () => {
    const toInteger = await loadToInteger(makeStub(12))
    expect(toInteger('any')).to.equal(12)
  })

  it('returns 0 when toFinite returns 0', async () => {
    const toInteger = await loadToInteger(makeStub(0))
    expect(toInteger('any')).to.equal(0)
  })
})
