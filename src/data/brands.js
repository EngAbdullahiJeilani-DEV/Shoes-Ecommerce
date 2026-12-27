export const BRANDS = [
  { id: 'nike', name: 'Nike', tagline: 'Performance Icons' },
  { id: 'adidas', name: 'Adidas', tagline: 'Sport Heritage' },
  { id: 'puma', name: 'Puma', tagline: 'Street Velocity' },
  { id: 'new-balance', name: 'New Balance', tagline: 'Engineered Comfort' },
  { id: 'reebok', name: 'Reebok', tagline: 'Classic Athletics' },
  { id: 'asics', name: 'ASICS', tagline: 'Precision Running' },
];

export const PAYMENT_METHODS = [
  {
    id: 'EVC Plus',
    name: 'EVC Plus',
    provider: 'Hormuud Telecom',
    shortCode: '*712#',
    recipientLabel: 'MAVRO Merchant',
    recipientNumber: '+252 61 916 0317',
    accent: '#00A651',
    instructions:
      'Dial *712*619160317*[AMOUNT]# from your Hormuud line, then enter the SMS transaction reference below. Never enter your PIN on this website.',
  },
  {
    id: 'eDahab',
    name: 'eDahab',
    provider: 'Somtel',
    shortCode: '*110#',
    recipientLabel: 'MAVRO Store',
    recipientNumber: '+252 62 916 0317',
    accent: '#F59E0B',
    instructions:
      'Send the exact order total via eDahab (*110#) to +252 62 916 0317 and paste your confirmation reference code below. Never enter your PIN here.',
  },
  {
    id: 'ZAAD',
    name: 'ZAAD',
    provider: 'Telesom',
    shortCode: '*220#',
    recipientLabel: 'MAVRO Footwear',
    recipientNumber: '+252 63 916 0317',
    accent: '#2563EB',
    instructions:
      'Transfer the order total via ZAAD (*220#) to +252 63 916 0317 and submit the transaction reference below for verification. Never enter your PIN here.',
  },
  {
    id: 'Jeeb',
    name: 'Jeeb',
    provider: 'Golis / Jeeb Wallet',
    shortCode: 'Jeeb App',
    recipientLabel: 'MAVRO Official',
    recipientNumber: '+252 61 916 0317',
    accent: '#7C3AED',
    instructions:
      'Open the Jeeb wallet app, send the exact order total to +252 61 916 0317, and submit your transaction reference below for admin verification.',
  },
];

export const ORDER_STATUSES = [
  'Pending',
  'Confirmed',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
];

export const PAYMENT_STATUSES = [
  'Pending Verification',
  'Verified',
  'Rejected',
];
