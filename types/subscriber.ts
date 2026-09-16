export interface Subscriber {
  id: string;
  email: string;
  source: string;
  status: 'active' | 'unsubscribed';
  createdAt: string;
}
