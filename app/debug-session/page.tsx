'use client';

import { useSession } from 'next-auth/react';

export const metadata = {
  title: 'Debug Session | PIMJO',
  description: 'Inspect the current NextAuth session payload.'
};

export default function DebugSessionPage() {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return <div>Loading...</div>;
  }

  if (!session) {
    return <div>Not authenticated</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Session Debug Information</h1>
      <div className="bg-gray-100 p-4 rounded">
        <pre>{JSON.stringify(session, null, 2)}</pre>
      </div>
    </div>
  );
}
