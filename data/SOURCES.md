# Sources

| Data | URL | Terms |
|---|---|---|
| National baby names, 1880–present (`names.zip`: one file per year, rows of name, sex, count) | https://www.ssa.gov/oact/babynames/limits.html | U.S. government work (public domain) |
| Baby names by state and DC, 1910–present (`namesbystate.zip`) | https://www.ssa.gov/oact/babynames/limits.html | U.S. government work (public domain) |
| Catalog pages used as a fallback route to the same files | https://catalog.data.gov/dataset/baby-names-from-social-security-card-applications-national-data · https://catalog.data.gov/dataset/baby-names-from-social-security-card-applications-state-and-district-of-columbia-data | U.S. government work |

`fetch-data` records which source it used in `data/raw/source.json`; `transform` copies it into `years.json`.

## Gaps in the data

- **Rare names.** To protect privacy, SSA leaves out any name given to fewer than 5 babies of one sex in a year, and the state files apply the same rule per state. A missing year can mean fewer than 5 babies, not none, and yearly totals run slightly below the true number of births.
- **Trimmed for size.** Names given to fewer than 100 babies across all years are left out; ranks are kept for the top 1,000 only, as in SSA's own tables; state data is kept for names with at least 1,000 babies nationally.
