const API_URL = '/api/api/v1/chat/completions';
const AUTH_URL = '/auth/api/v2/oauth';
const CLIENT_SECRET = import.meta.env.VITE_GIGACHAT_API_KEY;

async function getAccessToken(): Promise<string> {
  const response = await fetch(AUTH_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Accept': 'application/json',
      'Authorization': `Bearer ${CLIENT_SECRET}`,
      'RqUID': crypto.randomUUID()
    },
    body: new URLSearchParams({
      scope: 'GIGACHAT_API_PERS'
    })
  });

  if (!response.ok) {
    throw new Error(`Ошибка получения токена: ${response.status}`);
  }

  const data = await response.json();
  return data.access_token;
}

export async function sendMessageToGigaChat(message: string): Promise<string> {
  try {
    const token = await getAccessToken();

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        model: 'GigaChat',
        messages: [{ role: 'user', content: message }],
        temperature: 0.7,
        max_tokens: 1000
      })
    });

    if (!response.ok) {
      throw new Error(`Ошибка API: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || 'Нет ответа';
  } catch (error) {
    console.error('Error:', error);
    return 'Ошибка соединения с API';
  }
}