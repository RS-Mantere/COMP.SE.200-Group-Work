# Failure analysis (step 10)

Run date: 2026-11-30. Command: `npm test`.
Result: 158 passing, 11 failing.

For each failure we checked two things:
1. Is the test correct? The expected value must follow from the JSDoc or from a store requirement in the test plan.
2. Is the library wrong? We called the function directly in Node and compared the actual value with the source code.

All 11 failures come from 4 defects. No failing test was faulty.

## Defect 1: clamp returns the lower bound for most inputs

Failing tests (5), all in `test/clamp.test.js`:
- lowers a number above the range to the upper bound
- keeps a number inside the range unchanged
- keeps a number equal to the upper bound
- limits a cart quantity to the stock of 99
- converts numeric strings

Oracle: JSDoc says "Clamps `number` within the inclusive `lower` and `upper` bounds". Its own example says `clamp(10, -5, 5)` returns 5.

Actual values:

| Call | Expected | Actual |
|---|---|---|
| `clamp(10, -5, 5)` | 5 | -5 |
| `clamp(3, 1, 10)` | 3 | 1 |
| `clamp(10, 1, 10)` | 10 | 1 |
| `clamp(150, 1, 99)` | 99 | 1 |
| `clamp('15', '1', '10')` | 10 | 1 |

Cause in `src/clamp.js` lines 22 and 23: the comparisons are inverted.
`number >= upper ? number : upper` should be `number <= upper ? number : upper`, and
`number <= lower ? number : lower` should be `number >= lower ? number : lower`.
The test for a value below the range passes only by chance, because the function returns the lower bound for almost every input.

Store impact: cart quantity limits and page number limits (Scenarios 1 and 5) break. Severity High.

## Defect 2: filter returns `[[]]` when no element matches

Failing tests (3), all in `test/filter.test.js`:
- returns an empty array when nothing matches
- returns an empty array for an empty input
- returns an empty array for null

Oracle: JSDoc says "Returns the new filtered array". An array that contains no matching elements is `[]`.

Actual values: `filter([1, 2, 3], () => false)`, `filter([], () => true)` and `filter(null, () => true)` all return `[[]]`.

Cause in `src/filter.js` line 23: the result starts as `[[]]` instead of `[]`. When at least one element matches, it overwrites index 0, so the bug is hidden in the normal case.

Store impact: an empty search result has length 1 and looks like one product. `isEmpty(filter(...))` returns false. Severity High for Scenario 1 search.

## Defect 3: add joins strings instead of adding them

Failing tests (2), both in `test/add.test.js`:
- adds numeric strings from form fields as numbers
- adds a number and a numeric string as numbers

Oracle: JSDoc says "Adds two numbers" and "Returns the total". The test plan (Scenario 2, and the complexity note for add.js) requires that price strings from form fields are not concatenated.

Actual values: `add('6', '4')` and `add(6, '4')` return the string `"64"`. `add('4.90', '1.10')` returns `"4.901.10"`.

Cause: `.internal/createMathOperation.js` converts both values to strings if either value is a string, then applies `+`.

Note: the JSDoc types the parameters as numbers, so string input is outside the documented contract. We still report it because the store passes form values, and the result is a wrong price with no error. Severity High, or Medium if the store always converts input first.

## Defect 4: ceil returns NaN for Infinity when precision is given

Failing test (1), in `test/ai-generated/ceil.ai.test.js`:
- returns Infinity for Infinity

Oracle: JSDoc says ceil "returns the rounded up number". Infinity rounded up is Infinity. Without precision, `ceil(Infinity)` already returns Infinity, so the two cases are inconsistent.

Actual values: `ceil(Infinity)` returns Infinity, but `ceil(Infinity, 2)` and `ceil(-Infinity, 2)` return NaN.

Cause in `.internal/createRound.js`: the exponent shift builds the string `"Infinitye2"`, and `Math.ceil` turns it into NaN.

Store impact: low. Prices are never infinite in normal use. Severity Low.

This defect was found only by the AI generated suite. The self designed suites did not test Infinity.
