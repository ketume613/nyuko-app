// ntfyの購読済みトピックを固定し、共有コードや役割選択を不要にします。
const RELAY_URL = 'https://nyuko-notification-relay.vercel.app/api/send';
const button = document.getElementById('send');
const status = document.getElementById('status');
let sending = false;
button.addEventListener('click', async () => {
  if (sending) return;
  sending = true;
  button.disabled = true;
  status.textContent = '通知を送信しています…';
  try {
    const response = await fetch(RELAY_URL, {
      method: 'POST',
      headers: {'Content-Type': 'text/plain'},
      body: '入庫しました'
    });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const result = await response.json();
    if (!result.ok) throw new Error('通知送信に失敗しました');
    status.textContent = '送信完了：' + new Date().toLocaleTimeString('ja-JP');
    if (navigator.vibrate) navigator.vibrate(100);
  } catch (error) {
    console.error(error);
    status.textContent = '送信失敗：' + (error.message || '通信状態を確認してください');
  } finally {
    sending = false;
    button.disabled = false;
  }
});
