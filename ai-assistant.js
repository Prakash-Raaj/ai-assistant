import { request } from 'express';
import 'dotenv/config';

const base_url = 'https://app.backboard.io/api/assistants';
const headers = {
  'X-API-Key': process.env.BACKBOARD_API_KEY,
  'Content-Type': 'application/json',
};

const options = {
  method: 'POST',
  headers: headers,
  body: JSON.stringify({
    name: 'My assistant',
    system_prompt: 'Hello, assistant',
  }),
};

const createAssistant = async () => {
  try {
    const response = await fetch(base_url, options);
    const data = await response.json();
    return data.assistant_id;
  } catch (error) {
    console.error(error);
  }
};

async function createThread(assistantId) {
  const res = await fetch(`${base_url}/${assistantId}/threads`, {
    method: 'POST',
    headers,
    body: JSON.stringify({}),
  });
  const data = await res.json();
  return data.thread_id;
}

async function sendMessage(threadId, message) {
  const res = await fetch(
    `https://app.backboard.io/api/threads/${threadId}/messages`,
    {
      method: 'POST',
      headers,
      body: JSON.stringify({
        content: message,
        stream: false,
      }),
    },
  );
  return res.json();
}

(async () => {
  const assistant_id = await createAssistant();
  console.log('assistant id:', assistant_id);

  if (!assistant_id) return;

  const threadId = await createThread(assistant_id);
  console.log('thread id:', threadId);

  if (!threadId) return;

  const reply = await sendMessage(
    threadId,
    'Suggest me any good hackathons near toronto',
  );
  console.log('assistant reply:', reply);
})();
