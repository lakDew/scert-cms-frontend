export function readSession() {
  try {
    return {
      token: sessionStorage.getItem('authToken'),
      user: JSON.parse(sessionStorage.getItem('authUser') || 'null'),
    };
  } catch {
    return { token: null, user: null };
  }
}
