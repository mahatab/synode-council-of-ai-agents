/**
 * Name of the place this system keeps API keys, for labels shown to the user.
 * Keys go to the macOS Keychain on a Mac and to Windows Credential Manager on
 * Windows (see the keychain module in council-core).
 */
export function credentialStoreName(): string {
  const agent = typeof navigator === 'undefined' ? '' : navigator.userAgent;
  if (/Windows/i.test(agent)) return 'Windows Credential Manager';
  if (/Mac/i.test(agent)) return 'macOS Keychain';
  return "your system's secure credential store";
}
