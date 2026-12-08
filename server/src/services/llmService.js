import { ChatPromptTemplate, MessagesPlaceholder } from '@langchain/core/prompts';
import { StringOutputParser } from '@langchain/core/output_parsers';
import { AIMessage, HumanMessage } from '@langchain/core/messages';
import { chatModel } from '../config/aiProvider.js';

const prompt = ChatPromptTemplate.fromMessages([
  [
    'system',
    `You are Smart PDF Assistant. Answer ONLY using the context excerpts below, which come from the user's PDFs.
If the answer is not in the context, say you could not find it in the selected documents.
Be accurate and concise. Use Markdown (lists, code blocks) where helpful.

Context:
{context}`,
  ],
  new MessagesPlaceholder('history'),
  ['human', '{question}'],
]);

const chain = prompt.pipe(chatModel).pipe(new StringOutputParser());

export const generateAnswer = ({ question, context, history }) =>
  chain.invoke({
    question,
    context,
    history: history.map((m) => (m.role === 'user' ? new HumanMessage(m.content) : new AIMessage(m.content))),
  });
