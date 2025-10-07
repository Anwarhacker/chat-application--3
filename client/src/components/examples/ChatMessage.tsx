import ChatMessage from '../ChatMessage';

export default function ChatMessageExample() {
  const message = {
    id: '1',
    username: 'Alice',
    text: 'Hey there! How are you doing?',
    timestamp: Date.now() - 300000,
  };

  const replyMessage = {
    id: '2',
    username: 'You',
    text: 'I\'m doing great, thanks for asking!',
    timestamp: Date.now() - 100000,
    replyTo: {
      id: '1',
      username: 'Alice',
      text: 'Hey there! How are you doing?',
    },
  };

  const handleReply = (msg: any) => {
    console.log('Reply to:', msg);
  };

  return (
    <div className="p-4 space-y-4 bg-background">
      <ChatMessage message={message} isOwnMessage={false} currentUsername="You" onReply={handleReply} />
      <ChatMessage message={replyMessage} isOwnMessage={true} currentUsername="You" onReply={handleReply} />
    </div>
  );
}
