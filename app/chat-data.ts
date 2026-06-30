export type Message = {
  id: string;
  text: string;
  sender: 'me' | 'them';
};

export type Conversation = {
  id: string;
  name: string;
  type: 'person' | 'group';
  preview: string;
  messages: Message[];
};

const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: '1',
    name: 'Hassan Abubakar',
    type: 'person',
    preview: 'See you at the campus cafe.',
    messages: [
      { id: 'm1', text: 'Hey, are you still joining the study circle?', sender: 'them' },
      { id: 'm2', text: 'Yes, I will be there at 6 PM.', sender: 'me' },
    ],
  },
  {
    id: '2',
    name: 'Amina Yusuf',
    type: 'person',
    preview: 'I can help with the notes.',
    messages: [{ id: 'm3', text: 'I can share the lecture notes.', sender: 'them' }],
  },
  {
    id: '3',
    name: 'Daniel Green',
    type: 'person',
    preview: 'Your order is ready.',
    messages: [{ id: 'm4', text: 'Your order is ready for pickup.', sender: 'them' }],
  },
  {
    id: '4',
    name: 'Zara Ali',
    type: 'person',
    preview: 'Let me know if you need a ride.',
    messages: [{ id: 'm5', text: 'Let me know if you need a ride home.', sender: 'them' }],
  },
  {
    id: '5',
    name: 'Musa Bello',
    type: 'person',
    preview: 'The lab room changed.',
    messages: [{ id: 'm6', text: 'The lab room changed for today.', sender: 'them' }],
  },
  {
    id: '6',
    name: 'Campus Support Circle',
    type: 'group',
    preview: 'Emergency drill at 3 PM.',
    messages: [{ id: 'm7', text: 'Emergency drill at 3 PM today.', sender: 'them' }],
  },
  {
    id: '7',
    name: 'Project Team',
    type: 'group',
    preview: 'Please share your progress.',
    messages: [{ id: 'm8', text: 'Please share your progress before noon.', sender: 'them' }],
  },
  {
    id: '8',
    name: 'Housing Friends',
    type: 'group',
    preview: 'Room swap meeting tomorrow.',
    messages: [{ id: 'm9', text: 'Room swap meeting tomorrow at 8 PM.', sender: 'them' }],
  },
];

let conversations: Conversation[] = INITIAL_CONVERSATIONS.map((item) => ({
  ...item,
  messages: item.messages.map((message) => ({ ...message })),
}));

export function getConversations(): Conversation[] {
  return conversations.map((item) => ({
    ...item,
    messages: item.messages.map((message) => ({ ...message })),
  }));
}

export function getConversationById(id: string): Conversation | undefined {
  const found = conversations.find((item) => item.id === id);
  if (!found) {
    return undefined;
  }

  return {
    ...found,
    messages: found.messages.map((message) => ({ ...message })),
  };
}

export function addMessageToConversation(conversationId: string, text: string): Conversation | undefined {
  const conversation = conversations.find((item) => item.id === conversationId);
  if (!conversation) {
    return undefined;
  }

  const updatedConversation = {
    ...conversation,
    preview: text,
    messages: [
      ...conversation.messages,
      { id: `${Date.now()}`, text, sender: 'me' as const },
    ],
  };

  conversations = conversations.map((item) => (item.id === conversationId ? updatedConversation : item));

  return {
    ...updatedConversation,
    messages: updatedConversation.messages.map((message) => ({ ...message })),
  };
}
