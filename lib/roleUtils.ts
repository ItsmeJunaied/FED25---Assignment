export function getUserRoleFromSession(user: any): 'admin' | 'customer' {

  if (user?.role) {
    return user.role;
  }
  

  return 'customer';
}

export function isAdmin(user: any): boolean {
  return getUserRoleFromSession(user) === 'admin';
}
