export function getLoginErrorMessage(code: string | undefined): string {
  switch (code) {
    case 'invalid_credentials':
      return 'Incorrect email or password.'

    case 'email_not_confirmed':
      return 'Confirm your email before logging in.'

    case 'over_request_rate_limit':
      return 'Too many attempts. Wait a minute and try again.'

    default:
      return 'We could not log you in. Please try again.'
  }
}
