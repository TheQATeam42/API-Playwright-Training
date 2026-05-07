/**
 * Enum representing different types of tests used for test categorization.
 * Each test type corresponds to a specific testing strategy or purpose.
 */
enum TestType {
  Regression = "@Regression",
  Smoke = "@Smoke",
  Sanity = "@Sanity",
  Negative = "@Negative",
  Secondary = "@Secondary",
  Exploratory = "@Exploratory",
  UX = "@UX",
  BugTracking = "@BugTracking",
}

export default TestType;
