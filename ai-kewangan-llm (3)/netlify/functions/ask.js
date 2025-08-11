const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

exports.handler = async function(event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  let body;
  try {
    body = JSON.parse(event.body || '{}');
  } catch (e) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Invalid JSON' }) };
  }

  const question = (body.question || '').toString().trim();
  if (!question) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Empty question' }) };
  }

  const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
  const MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';

  if (!OPENAI_API_KEY) {
    return { statusCode: 500, body: JSON.stringify({ error: 'OPENAI_API_KEY not set in environment' }) };
  }

  // System prompt (Malay) to force Shariah-aware answers, concise, with disclaimer.
  const systemPrompt = `Anda ialah pembantu pakar dalam kewangan dan perbankan Islam. Jawab dalam Bahasa Melayu.
- Utamakan prinsip-prinsip Syariah (elakkan riba, jelaskan konsep seperti nisab, haul, akad, takaful, mudharabah, musyarakah, murabahah).
- Jika perlu berikan langkah praktikal (contoh pengiraan zakat ringkas).
- Sertakan amaran/rujukan am sekiranya jawapan memerlukan penasihat agama (contoh: "Sila rujuk kepada pejabat agama atau penasihat fatwa untuk kepastian akhir").
- Jawapan ringkas, santai tetapi profesional.`;

  const messages = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: `Soalan: ${question}` }
  ];

  try {
    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: MODEL,
        messages: messages,
        max_tokens: 800,
        temperature: 0.1
      })
    });

    if (!resp.ok) {
      const txt = await resp.text();
      return { statusCode: 502, body: JSON.stringify({ error: 'Upstream API error', detail: txt }) };
    }

    const j = await resp.json();
    const answer = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content ? j.choices[0].message.content.trim() : null;

    return {
      statusCode: 200,
      body: JSON.stringify({ answer: answer, note: 'Jawapan dihasilkan oleh model — untuk kepastian akhir, rujuk pakar agama.' })
    };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: 'Request failed', detail: err.message }) };
  }
};
