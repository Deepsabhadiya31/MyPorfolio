export interface AutomationNode {
  id: string;
  label: string;
  sublabel: string;
}

export interface SheetRow {
  orderId: string;
  customerName: string;
  foodItem: string;
  quantity: number;
  orderType: 'Delivery' | 'Pickup';
  contact: string;
  status: 'Received' | 'In Kitchen' | 'Completed';
  timestamp: string;
  isNew?: boolean;
}

export interface AutomationProject {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  badge: string;
  disclaimer: string;
  technologies: string[];
  nodes: AutomationNode[];
  workflowExplanation: string[];
}

export const INITIAL_SHEET_ROWS: SheetRow[] = [
  {
    orderId: '#ORD-1041',
    customerName: 'Sarah Jenkins',
    foodItem: 'Truffle Burger',
    quantity: 2,
    orderType: 'Delivery',
    contact: '+1-555-0192',
    status: 'Completed',
    timestamp: '19:42',
  },
  {
    orderId: '#ORD-1042',
    customerName: 'Alex Rivera',
    foodItem: 'Margherita Pizza',
    quantity: 1,
    orderType: 'Pickup',
    contact: '+1-555-0144',
    status: 'In Kitchen',
    timestamp: '20:15',
  },
  {
    orderId: '#ORD-1043',
    customerName: 'Maya Patel',
    foodItem: 'Spicy Ramen',
    quantity: 2,
    orderType: 'Delivery',
    contact: '+1-555-0178',
    status: 'Received',
    timestamp: '20:38',
  },
];

export const RESTAURANT_AUTOMATION_PROJECT: AutomationProject = {
  id: 'restaurant-booking',
  number: 'N8N-01',
  title: 'Restaurant Food Booking Automation',
  tagline: 'Automated Telegram-to-Google-Sheets Food Ordering Pipeline',
  description:
    'An automated restaurant ordering workflow concept that uses a Telegram bot to collect customer food orders and n8n to process the information and organize it in Google Sheets.',
  problem:
    'Restaurant staff spend hours manually answering order chats, transcribing food selections into spreadsheets, verifying pickup/delivery details, and manually dispatching confirmation receipts, causing order backlog and transcription errors.',
  solution:
    'Engineered an event-driven n8n workflow triggered via Telegram Webhooks. An automated bot conducts structured ordering conversations, validates customer selections, appends structured rows to Google Sheets, and sends instant confirmation messages.',
  badge: 'n8n WORKFLOW',
  disclaimer: 'INTERACTIVE DEMO · SIMULATED WORKFLOW',
  technologies: [
    'n8n Engine',
    'Telegram Bot API',
    'Google Sheets API',
    'Webhook Triggers',
    'JSON Transformation',
    'Data Validation',
  ],
  nodes: [
    { id: 'customer', label: 'Customer Message', sublabel: 'Telegram Client' },
    { id: 'telegram_bot', label: 'Telegram Bot', sublabel: 'Webhook Ingestion' },
    { id: 'n8n_core', label: 'n8n Workflow', sublabel: 'Event Processing' },
    { id: 'validate', label: 'Validate Order', sublabel: 'Payload Rules' },
    { id: 'sheets', label: 'Google Sheets', sublabel: 'Row Append' },
    { id: 'confirm', label: 'Confirmation Message', sublabel: 'Telegram Response' },
  ],
  workflowExplanation: [
    '1. Webhook Ingestion: Telegram Bot API dispatches incoming chat payloads to an n8n webhook listener.',
    '2. Conversation State: n8n evaluates user answers across multi-step ordering questions (Item, Qty, Type, Contact).',
    '3. Validation Logic: A Code/Filter node verifies that all fields are populated and phone format is valid.',
    '4. Google Sheets Persistence: An authenticated Google Sheets node appends a new row in real-time.',
    '5. Dispatch Confirmation: Telegram SendMessage node formats an order summary receipt with unique Order ID.',
  ],
};

export const CHATBOT_AUTOMATION_PROJECT: AutomationProject = {
  id: 'customer-support-chatbot',
  number: 'N8N-02',
  title: 'Telegram Customer Support Chatbot',
  tagline: 'Automated 24/7 Customer Assistant with Multi-Topic Routing',
  description:
    'A Telegram chatbot concept designed to respond to common customer questions, provide helpful information, and guide users through basic interactions using an automated workflow.',
  problem:
    'High volumes of repetitive tier-1 customer inquiries (services offered, workflow mechanics, operating hours, escalation routes) delay agent response times and drive up support operational costs.',
  solution:
    'Designed an n8n workflow pipeline that ingests Telegram chat messages, processes text intents via rule-based decision trees, dispatches tailored guidance in milliseconds, and provides graceful fallbacks with escalation paths.',
  badge: 'n8n WORKFLOW',
  disclaimer: 'INTERACTIVE DEMO · SIMULATED WORKFLOW',
  technologies: [
    'n8n Workflow',
    'Telegram Bot API',
    'Webhook Triggers',
    'Switch & Router Nodes',
    'Regex Intent Parsing',
    'Typing Indicators',
  ],
  nodes: [
    { id: 'msg_in', label: 'Telegram Message', sublabel: 'User Query' },
    { id: 'trigger', label: 'n8n Trigger', sublabel: 'Webhook Event' },
    { id: 'process', label: 'Message Processing', sublabel: 'Intent Extraction' },
    { id: 'logic', label: 'Response Logic', sublabel: 'Switch Node' },
    { id: 'reply', label: 'Telegram Reply', sublabel: 'Bot Message' },
  ],
  workflowExplanation: [
    '1. Trigger Event: Telegram Webhook delivers user query string and chat context to the n8n start trigger.',
    '2. Message Processing: A Function node cleans text, converts to lowercase, and extracts key search tokens.',
    '3. Decision Logic: A Switch node matches keywords against FAQ intents (services, how it works, support, greetings).',
    '4. Typing State: Workflow sends a chat action "typing" signal to indicate the bot is generating a reply.',
    '5. Telegram Dispatch: Formatted response is returned back to the user chat instantly without external API dependencies.',
  ],
};
