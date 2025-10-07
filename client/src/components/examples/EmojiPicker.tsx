import EmojiPicker from '../EmojiPicker';

export default function EmojiPickerExample() {
  const handleEmojiSelect = (emoji: string) => {
    console.log('Emoji selected:', emoji);
  };

  return (
    <div className="p-4 bg-background">
      <EmojiPicker onEmojiSelect={handleEmojiSelect} />
    </div>
  );
}
