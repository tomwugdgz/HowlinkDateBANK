
/**
 * 模拟亲邻开门App对接API
 * 用于将皓邻的试用活动同步并上架到亲邻开门App的首页或福利频道
 */
export const syncToGateApp = async (trial: any) => {
  console.log(`[GateApp Sync] 正在同步活动 "${trial.productName}" 到亲邻开门App...`);
  
  // 模拟网络请求
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`[GateApp Sync] 活动已在亲邻App成功上架。外部ID: GATE_${trial.id}`);
      resolve({ success: true, gateAppUrl: `qinline://trial/detail?id=${trial.id}` });
    }, 800);
  });
};
