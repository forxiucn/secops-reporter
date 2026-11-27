/**
 * Host half of the security-report bundle.
 *
 * The Host owns nothing here on purpose: the report renderer is a plain Node
 * module (`./template`) that callers import directly, and the settings page is
 * a Client module that keeps its state in the browser. `apply` exists so the
 * bundle has a row the profile can enable, disable and configure like any other.
 */
export function apply() {}
