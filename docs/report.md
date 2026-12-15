# HMS Medico Bug Report

## Verified Finding: Pharmacy inventory count mismatch

**Affected page:** Pharmacy (`/#pharmacy`), unfiltered medication inventory.

**Severity: Low.** The inconsistent total is unlikely to stop routine work, but can mislead staff checking catalog size and gives assistive technology a different count from the visible footer.

**Steps to reproduce:**
1. Open HMS Medico at `https://hms-medico-77w5.vercel.app/`.
2. Open **Pharmacy** from the workspace navigation.
3. Leave Search and Category blank, keep **All medications** selected, and compare the table count with the footer.
4. Clear filters and repeat; the same totals appear.

**Expected behaviour:** The table’s item count and the inventory footer should report the same number of records for the same unfiltered list.

**Actual behaviour:** The table accessibility label reports “showing 0–500 of 887 items,” while the page footer reports “886 records.” This mismatch was reproduced on the default list and after clearing filters. As a control, searching for one medication returned one row and a “1 record” footer.

**Evidence:** Browser accessibility output showed the table label and footer in the same unfiltered page state. A browser screenshot captured the visible “886 records” footer; the 887 figure is exposed by the table’s accessibility label.

**Impact:** Staff and screen-reader users receive conflicting catalog totals, weakening trust in inventory counts. No medication was added or changed, no patient record was opened, and no clinical or billing transaction was performed during verification.
