import { Stack, useRouter } from 'expo-router';

import StatusMessage from '@/components/StatusMessage';

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <>
      <Stack.Screen options={{ title: 'My Profile' }} />
      <StatusMessage
        title="You are signed in"
        text="Your profile details come next."
        actionLabel="Back to the store"
        onAction={() => router.dismissTo('/')}
      />
    </>
  );
}
