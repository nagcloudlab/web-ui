/* Glossary for the catalogue deck (single source: slides and the G panel both read it). */
Deck.glossary([
  { term: 'LLM', short: 'predicts the next token', def: 'A model that predicts the next token, trained on large amounts of text.', example: 'The model behind Ask NBank' },
  { term: 'Token', short: 'a small piece of text', def: 'A piece of text the model reads or writes; cost and time scale with tokens.', example: '“transfer” ≈ 1 token' },
  { term: 'Prompt', short: 'everything sent to the model', def: 'Everything sent to the model for one request: instructions, context, question.', example: 'system + policy chunks + question' },
  { term: 'Context window', short: 'how much it can read at once', def: 'The most tokens a model can read in one request.', example: '200k tokens' },
  { term: 'RAG', short: 'look it up, then answer', def: 'Retrieve relevant documents first, then ask the model to answer from them.', example: 'search the policy index, then answer', aka: 'retrieval-augmented generation' },
  { term: 'Embedding', short: 'text placed by meaning', def: 'A list of numbers that places text by meaning, so similar text is close.', example: 'used to search the vector index' },
  { term: 'Hallucination', short: 'fluent, but not supported', def: 'A fluent answer that is not supported by the evidence.', example: '₹1,00,000 instead of ₹25,000' },
  { term: 'Agent', short: 'a model that uses tools', def: 'A model that plans and calls tools in a loop to reach a goal.', example: 'reads logs, then drafts a fix' },
  { term: 'MCP', short: 'a standard plug for tools', def: 'Model Context Protocol: a standard way to give models tools and data.', example: 'a server exposing “get_metrics”' },
  { term: 'TTFT', short: 'wait until the first word', def: 'Time to first token: how long until the first word appears.', example: 'target under 1.5 s', aka: 'time to first token' },
  { term: 'p95 / p99', short: 'the slow end of latency', def: 'The latency that 95 % / 99 % of requests are faster than.', example: 'p95 = 2.1 s' },
  { term: 'Guardrail', short: 'a check that blocks unsafe text', def: 'A check before or after the model that blocks unsafe input or output.', example: 'block account numbers in answers' },
]);
