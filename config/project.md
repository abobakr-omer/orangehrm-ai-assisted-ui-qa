# Project Configuration

## Project

- Name: OrangeHRM Demo
- URL: https://opensource-demo.orangehrmlive.com/

## Testing Type

- UI Testing Only

## In-Scope Modules

- Authentication
  - Login with valid credentials
  - Login with invalid credentials
  - Required-field validation
  - Forgot Password request screen
  - Logout

- PIM
  - Employee List
  - Employee Search / Reset
  - Add Employee
  - Employee Personal Details

## Out-of-Scope

- API Testing
- Admin
- Leave
- Recruitment
- Performance
- Buzz
- Time
- Dashboard Testing
- Destructive testing of records not created by the current test run

## Browser

- Chromium

## Test Data Rules

- Use unique test data prefix: `AIQA`
- Clean up only records created by the current test run
- Do not modify or delete data belonging to other users

## Output Root

- `artifacts/`