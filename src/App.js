import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';
import { getRewardStatus } from './loyalty';

export default function App() {

  const [orders, setOrders] = useState(0);

  const status = getRewardStatus(orders);

  const addOrder = () => {
    if (orders >= 10) {
      setOrders(0); // reset after reward
    } else {
      setOrders(orders + 1);
    }
  };

  return (
    <View style={{ padding: 40 }}>

      <Text style={{ fontSize: 24 }}>
        🍔 Loyalty Tracker
      </Text>

      <Text style={{ marginTop: 20 }}>
        Orders: {orders}
      </Text>

      <Text style={{ marginTop: 10 }}>
        {status.message}
      </Text>

      <Button
        title="Place Order"
        onPress={addOrder}
      />

    </View>
  );
}
