# Feedback Desk

A responsive React feedback form built with Vite. The form demonstrates controlled
inputs, shared state updates, validation, an accessible review dialog, and a
frontend-only confirmation flow. No feedback is transmitted or stored.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build, run
`npm run build` and `npm run preview`.

## Form behavior

- `FeedbackForm.jsx` keeps the name, email, and feedback message in one `useState`
  object. One `handleChange` handler uses the input's `name` and `value` to update
  the changed field while preserving the other values.
- `handleSubmit` prevents the browser's default submission, trims the values,
  checks required fields and email format, then opens a review dialog.
- Going back from the dialog preserves the entered values. Confirming clears the
  form and displays a message that the demo did not send or save the feedback.
- `FeedbackForm.css` contains the component styles and responsive layout;
  `index.css` contains the global reset and typography defaults.

In the state update `{ ...previous, [name]: value }`, the spread operator copies
the current fields, and the computed property name `[name]` selects the field
being edited.
