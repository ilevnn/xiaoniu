fetch('http://43.133.227.52/api/reset', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + 'practice-2-1795748377450-269972ad70a61'
  },
  body: JSON.stringify({})
}).then(async r => {
  console.log('HTTP状态:', r.status);
  console.log('返回内容:', await r.text());
});
