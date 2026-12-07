# AI prompts for the AI generated test suites

Tool: Claude (Anthropic), used through Claude Code.
Date: 2026-11-30.
Output files: `test/ai-generated/ceil.ai.test.js` and `test/ai-generated/isEmpty.ai.test.js`.

## Method

1. We gave the AI one prompt per function.
2. The prompt contains only the JSDoc comment and the store context. It does not contain the
   implementation. The goal was to make the JSDoc the oracle, not the current behaviour of the code.
3. We asked for Mocha and Chai code that fits our existing setup.
4. We ran the output without edits first, then reviewed each failing case by hand.

Note for the report: the same AI session had seen the library source earlier while it set up the
project. So the AI was not fully blind to the implementation.

## Prompt 1: ceil

```
You are writing unit tests for a JavaScript utility library that an e-commerce food store
wants to reuse. The library has no documentation except JSDoc comments. Treat the JSDoc as
the specification. Do not assume the implementation is correct.

Store context: ceil is used to round a page ratio up to a whole page count, and to round
prices up to two decimals. Prices often come from HTML form fields as strings.

Function under test (JSDoc only):

/**
 * Computes `number` rounded up to `precision`. (Round up: the smallest integer greater
 * than or equal to a given number.)
 * @param {number} number The number to round up.
 * @param {number} [precision=0] The precision to round up to.
 * @returns {number} Returns the rounded up number.
 * @example
 * ceil(4.006)      // => 5
 * ceil(6.004, 2)   // => 6.01
 * ceil(6040, -2)   // => 6100
 */
export default ceil   // import ceil from '../../src/ceil.js'

Write a Mocha test file using Chai expect, ES module syntax. Put all tests in one describe
block named 'ceil: AI generated test cases'. Use equivalence partitioning and boundary value
analysis. Cover default precision, positive and negative precision, negative numbers, zero,
values that are already rounded, floating point edge cases, numeric strings, invalid input
and very large or very small values. One behaviour per it block, with a clear name.
```

## Prompt 2: isEmpty

```
You are writing unit tests for a JavaScript utility library that an e-commerce food store
wants to reuse. The library has no documentation except JSDoc comments. Treat the JSDoc as
the specification. Do not assume the implementation is correct.

Store context: isEmpty is used to check mandatory form fields, an empty shopping cart,
empty search results and empty filter objects.

Function under test (JSDoc only):

/**
 * Checks if `value` is an empty object, collection, map, or set.
 * Objects are considered empty if they have no own enumerable string keyed properties.
 * Array-like values such as `arguments` objects, arrays, buffers, strings, or jQuery-like
 * collections are considered empty if they have a `length` of `0`.
 * Similarly, maps and sets are considered empty if they have a `size` of `0`.
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is empty, else `false`.
 * @example
 * isEmpty(null)          // => true
 * isEmpty(true)          // => true
 * isEmpty(1)             // => true
 * isEmpty([1, 2, 3])     // => false
 * isEmpty('abc')         // => false
 * isEmpty({ 'a': 1 })    // => false
 */
export default isEmpty   // import isEmpty from '../../src/isEmpty.js'

Write a Mocha test file using Chai expect, ES module syntax. Put all tests in one describe
block named 'isEmpty: AI generated test cases'. Use equivalence partitioning and boundary
value analysis. Cover null and undefined, primitives, strings, arrays, sparse arrays,
plain objects, objects with inherited or non enumerable or symbol keys, Map, Set, arguments,
typed arrays, Buffers, array-like objects, prototype objects and class instances.
One behaviour per it block, with a clear name.
```
