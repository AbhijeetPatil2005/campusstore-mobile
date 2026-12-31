import { Stack } from 'expo-router';

import StatusMessage from '@/components/StatusMessage';
import { useCart } from '@/context/CartContext';
import { formatRupees } from '@/utils/format';

export default function CartScreen() {
  const { totalItems, totalAmount } = useCart();

  return (
    <>
      <Stack.Screen options={{ title: 'My Cart' }} />
      <StatusMessage
        title={`Items: ${totalItems}`}
        text={`Total: ${formatRupees(totalAmount)}. The full cart comes next.`}
      />
    </>
  );
}
