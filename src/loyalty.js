export function getRewardStatus(orderCount) {
  if (orderCount >= 10) {
    return {
      free: true,
      message: "🎉 You earned a FREE order!"
    };
  }

  return {
    free: false,
    message: `${10 - orderCount} orders until your free reward`
  };
}