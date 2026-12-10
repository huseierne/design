<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:
   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```
4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->

## Commit messages

- Format: `[#<work item id>] <short summary>`, e.g. `[#5715] Show all Designsystemet components in Storybook`. Ask for the id if it isn't known.
- One line is usually enough. Add a body only if something is non-obvious, and keep it to 1–2 sentences. No lists, sections or file-by-file explanations.
- No credit or attribution to Claude: no `Co-Authored-By: Claude ...` trailer, no "Generated with Claude Code" line, no tool mention in subject or body.
