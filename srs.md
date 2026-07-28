
# Software Requirements Specification

## Project Name

Web Calculator

## Version

1.0

## Purpose

The purpose of this project is to build a simple, responsive web calculator that performs basic arithmetic operations.

The calculator will run entirely in the user's browser and will be deployed using Azure Static Web Apps.

## Technology Stack

- HTML
- CSS
- JavaScript
- Git
- GitHub
- GitHub Actions
- Azure Static Web Apps

## Architecture

The application is a static front-end website.

```text
Browser
├── index.html
├── styles.css
└── script.js
````

There is:

* no backend
* no database
* no login system
* no server-side code

## Functional Requirements

### Number Input

The calculator shall allow the user to enter:

* digits 0 through 9
* decimal numbers

### Arithmetic Operations

The calculator shall support:

* addition
* subtraction
* multiplication
* division

### Clear Function

The calculator shall provide a Clear button that removes all current input.

### Backspace Function

The calculator shall provide a Backspace button that removes the last entered character.

### Calculate Function

The calculator shall calculate and display the result when the user presses the Equals button.

### Decimal Validation

The calculator should prevent more than one decimal point in the same number.

### Division by Zero

The calculator shall display an error message when the user attempts to divide by zero.

### Invalid Input

The calculator shall reject invalid expressions and display an error message.

## User Interface Requirements

The calculator shall include:

* a display area
* number buttons
* arithmetic operator buttons
* a Clear button
* a Backspace button
* an Equals button

The calculator shall be centered on the page.

## Non-Functional Requirements

### Responsive Design

The calculator shall work on:

* desktop computers
* tablets
* mobile phones

### Performance

Calculations shall appear immediately after the Equals button is pressed.

### Accessibility

Buttons should have clear labels and sufficient contrast.

### Maintainability

HTML, CSS, and JavaScript shall be stored in separate files.

## File Structure

```text
desktop-tutorial/
├── index.html
├── styles.css
├── script.js
├── README.md
├── SRS.md
└── .github/
    └── workflows/
```

## Deployment Requirements

The project shall be stored in GitHub.

Every push to the `main` branch shall trigger GitHub Actions.

GitHub Actions shall deploy the project to Azure Static Web Apps.

## Test Cases

| Test           | Input                      | Expected Result |
| -------------- | -------------------------- | --------------- |
| Addition       | 2 + 2                      | 4               |
| Subtraction    | 8 - 3                      | 5               |
| Multiplication | 6 × 7                      | 42              |
| Division       | 20 ÷ 5                     | 4               |
| Decimal        | 3.5 + 2.1                  | 5.6             |
| Divide by zero | 5 ÷ 0                      | Error message   |
| Clear          | Enter values, press C      | Display clears  |
| Backspace      | Enter 123, press Backspace | 12              |

## Future Enhancements

Possible future versions may include:

* keyboard support
* percentage calculations
* square root
* exponents
* memory buttons
* calculation history
* dark mode
* scientific calculator functions

````

