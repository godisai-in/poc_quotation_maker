# Quotation Maker

## Who uses it

Somebody with a small business who sends two or three quotations a week.

## What it does

1. Write the customer, a discount and a tax rate.
2. Add and delete items with quantity and price.
3. Show all amounts, and print the quotation. The browser can save it as a PDF.

## Rules

- A quantity is a whole number of 1 or more. A price is above 0 and has at most two decimals.
- Discount and tax are between 0 and 100 per cent.
- The discount is taken off the sum first. The tax is calculated on what is left.
- Each amount is rounded to whole paise. Half a paisa is rounded up.

## What it does not do

It is not an invoice, it does not know which tax rate is right for you, and it does not save old quotations.

## Done means

- 2 chairs for ₹500 each, 10% discount, 18% tax: sum ₹1,000, discount ₹100, tax ₹162, total ₹1,062.
- 3 pens for ₹0.10 each, without discount and tax: total ₹0.30.
