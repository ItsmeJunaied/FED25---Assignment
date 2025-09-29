export type AppUser = { role?: 'admin' | 'customer' } | null | undefined;

export function getUserRoleFromSession(user: AppUser): 'admin' | 'customer' {

  if (user?.role) {
    return user.role;
  }
  

  return 'customer';
}

export function isAdmin(user: AppUser): boolean {
  return getUserRoleFromSession(user) === 'admin';
}
