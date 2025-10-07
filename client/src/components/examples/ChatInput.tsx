import ChatInput from '../ChatInput';

export default function ChatInputExample() {
  const handleSend = (text: string) => {
    console.log('Message sent:', text);
  };

  return (
    <div className="h-20">
      <ChatInput onSendMessage={handleSend} />
    </div>
  );
}
