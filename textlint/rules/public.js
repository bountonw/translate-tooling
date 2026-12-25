import { createTextlintRule } from "../rule-factory.js";

// A paired double parenthesis, ((A/B)) or ((word)), marks an editor's choice and
// is intentional, so neither of its two closing parentheses is checked. The two
// lookarounds skip, in order, the second and the first of them. A "))" with no
// "((" before it is still reported.
const ruleDefinitions = [
  {
    name: "closing parenthesis not properly followed",
    regexp:
      /\)(?<!\(\([^()]*\)\))(?!(?<=\(\([^()]*\))\))[^ ’”;:,.!<…\[]/,
  },
];

export default createTextlintRule(ruleDefinitions);
