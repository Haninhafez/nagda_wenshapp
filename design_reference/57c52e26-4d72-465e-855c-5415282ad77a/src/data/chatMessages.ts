export interface ChatMessage {
  id: string;
  from: 'driver' | 'client';
  text: {ar: string;en: string;};
  time: string;
}

export const chatClient = {
  name: { ar: 'محمد عبد الله', en: 'Mohamed Abdallah' },
  phone: '+201012345678'
};

export const chatMessages: ChatMessage[] = [
{ id: 'm1', from: 'driver', text: { ar: 'السلام عليكم، أنا سواق الونش، في الطريق ليك.', en: "Hi, I'm the winch driver, on my way to you." }, time: '10:02' },
{ id: 'm2', from: 'client', text: { ar: 'وعليكم السلام، العربية قدام سيتي ستارز البوابة 3.', en: "Hi, the car is in front of City Stars, gate 3." }, time: '10:03' },
{ id: 'm3', from: 'driver', text: { ar: 'تمام، قدامي حوالي 8 دقايق.', en: "Okay, I'm about 8 minutes away." }, time: '10:03' },
{ id: 'm4', from: 'client', text: { ar: 'العربية فضية، والفرامل اليد مرفوعة.', en: 'The car is silver, and the handbrake is on.' }, time: '10:05' }];