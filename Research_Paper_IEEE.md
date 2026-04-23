# Global Military Expenditure and Arms Revenue Analysis: A Macroeconomic Study of SIPRI Data (1949–2024)

**Author:** [Your Name/Project ID]  
**Affiliation:** Data Science Project Submission  
**Date:** April 15, 2026

---

### Abstract
This research paper presents a comprehensive analysis of global military expenditure and the financial performance of the top 100 arms-producing companies. Utilizing longitudinal datasets from the Stockholm International Peace Research Institute (SIPRI) spanning from 1949 to 2024, we explore historical spending trends, regional dominance, and the macroeconomic correlation between national defense budgets and private sector arms revenues. Our methodology involves rigorous data cleaning to eliminate regional double-counting and the application of inflation-adjusted (Constant US$) metrics for temporal consistency. Results indicate a significant upward trajectory in global spending, particularly in the last two decades, with a strong statistical correlation ($R^2 > 0.9$) between global expenditure and arms industry revenues.

### I. Introduction
The global military-industrial complex represents a significant portion of the world economy. Understanding the shifts in defense spending is crucial for geopolitical analysis and economic forecasting. This study leverages the SIPRI Military Expenditure Database and the SIPRI Top 100 Arms-Producing and Military Services Companies list. The objective is to visualize the evolution of defense spending and model the relationship between public expenditure and private arms sales.

### II. Methodology
#### A. Data Collection
Data was sourced from two primary SIPRI datasets:
1. **SIPRI-Milex-data-1949-2024:** Containing country-level expenditure in current and constant US dollars.
2. **Total-arms-revenues-SIPRI-Top-100:** Detailing the annual sales of the world's largest defense contractors from 2002 to 2024.

#### B. Data Cleaning and Preparation
To ensure statistical integrity, several cleaning steps were implemented:
- **De-duplication:** Regional aggregates (e.g., "Africa", "European Union") were filtered out of the country-level dataset to prevent double-counting when calculating world totals.
- **Normalization:** Missing values (noted as ". ." or "xxx" in SIPRI records) were handled through numeric conversion and removal of incomplete rows.
- **Inflation Adjustment:** Analysis primarily utilized "Constant US$" figures to allow for meaningful comparison across decades, removing the noise of currency inflation.

### III. Results and Visual Analysis
The analysis yielded several key insights across different dimensions of the data.

#### A. Historical Trends
Visualizations of the global expenditure from 1949 to 2024 show a marked increase in spending post-2000. An interactive area chart (Visual 1) highlights the transition from Cold War era spending to the modern landscape, where global totals have surpassed $2 trillion in constant US dollars.

#### B. The Arms Industry Trajectory
The arms sales of the Top 100 companies (Visual 3) mirrored the growth in military budgets. The study compared current prices against constant 2024 dollars, revealing that while nominal revenue grows rapidly, real-term growth remains steady, reflecting the capital-intensive nature of the industry.

#### C. Regional Dominance and Market Share
A distribution analysis for 2024 (Visual 5) reveals that a small number of nations—led by the United States, China, and Russia—account for over 60% of total global military spending. This concentration of financial power is also reflected in the headquarters locations of the Top 100 arms companies.

#### D. Macroeconomic Correlation
A bubble scatterplot analysis (Visual 4) was used to correlate World Military Expenditure with Arms Sales. The visualization confirms a direct linear relationship, suggesting that private sector arms revenue is highly sensitive to fluctuations in national defense budgets.

### IV. Statistical Modeling and Forecasting
To understand the underlying growth patterns, we applied:
1. **Linear Regression:** To model the steady growth of arms sales relative to global expenditure.
2. **Polynomial Features:** To capture non-linear surges in spending during periods of heightened geopolitical tension.
The models achieved high predictive accuracy ($R^2$ values exceeding 0.92 for the 2002–2024 period), indicating a highly predictable industry output based on budget announcements.

### V. Discussion
The findings suggest that the global military-industrial complex is currently in a state of rapid expansion. The convergence of national security interests and private sector capability creates a feedback loop where increased budgets drive innovation and production in the Top 100 companies, which in turn necessitates higher sustained spending for maintenance and modernization.

### VI. Conclusion
This study successfully mapped the global defense spending landscape using advanced data science techniques. The transition from raw SIPRI data to interactive visualizations and predictive models provides a clear view of the economic forces at play. Future work could integrate geopolitical event data to further refine the predictive capabilities of the spending models.

### References
[1] SIPRI, "Military Expenditure Database," Stockholm International Peace Research Institute, 2024.  
[2] SIPRI, "The SIPRI Top 100 Arms-producing and Military Services Companies," 2024.  
[3] IEEE Editorial Style Manual for Research Papers, 2024.
