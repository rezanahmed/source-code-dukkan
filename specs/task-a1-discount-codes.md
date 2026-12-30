# Task A1: Make Discount Codes Safe

## 1. Goal
Prevent the same discount code from being applied more than once to a single cart. Ensure the final cart total never goes below zero.

## 2. Context
The relevant file is `src/cart/applyDiscount.ts`. The current function applies discount codes in the order provided. A customer may enter the same code multiple times and receive the discount repeatedly.

## 3. Behaviour
- Apply each discount code at most once per cart.
- If the same code appears more than once, apply it only on its first occurrence.
- Allow different valid discount codes to be applied in their original order.
- Never allow the cart total to become negative. If a discount is greater than the remaining total, the result must be zero.
- A discount must remain valid throughout its expiresAt date and become expired only after that date.
- Preserve the existing checks for unknown codes and minimum cart totals.

## 4. Limits
- Keep the existing applyDiscounts function interface unchanged.
- Do not change unrelated files or business logic.
- Do not add new dependencies.
- Keep all prices and discount amounts in IQD.
- Do not change the discount application order.

## 5. Acceptance Criteria
- Entering EID10 three times applies its discount only once.
- Entering two different valid discount codes applies both in the original order.
- A fixed discount greater than the remaining cart total results in a total of zero, not a negative number.
- A discount is accepted on its last valid date.
- Unknown, expired, and minimum-total-invalid codes continue to return the appropriate errors.

## 6. Checks
- Add or update automated tests for duplicate codes, different codes, zero minimum total, and expiry-date behaviour.
- Run npm test and confirm all relevant tests pass.
- Review the complete code diff before finishing.
