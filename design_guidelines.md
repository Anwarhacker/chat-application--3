# Design Guidelines: Real-Time Chat Application

## Design Approach: Design System-Inspired Utility Interface

**Selected Approach:** Modern messaging platform inspired by Discord, Slack, and Telegram's best practices - prioritizing clarity, speed, and usability over decorative elements.

**Core Principle:** Minimize visual noise to maximize focus on conversation flow and real-time communication.

---

## Color Palette

### Dark Mode (Primary)
- **Background Primary:** 222 47% 11% (deep charcoal)
- **Background Secondary:** 217 33% 17% (slate panels)
- **Background Tertiary:** 215 28% 22% (elevated surfaces)
- **Text Primary:** 210 40% 98% (crisp white)
- **Text Secondary:** 215 20% 65% (muted slate)
- **Accent/Brand:** 217 91% 60% (vibrant blue for sent messages)
- **Received Message:** 215 16% 25% (neutral dark gray)
- **Border/Divider:** 215 15% 25% (subtle separation)

### Light Mode
- **Background Primary:** 0 0% 100% (pure white)
- **Background Secondary:** 220 14% 96% (soft gray)
- **Text Primary:** 222 47% 11% (rich black)
- **Accent/Brand:** 217 91% 55% (slightly darker blue)
- **Received Message:** 220 14% 95% (light gray bubble)

---

## Typography

- **Primary Font:** Inter (via Google Fonts CDN)
- **Message Text:** text-sm to text-base, font-normal
- **Usernames:** text-xs, font-semibold
- **Timestamps:** text-xs, text-muted (opacity-70)
- **Input Field:** text-base, font-normal
- **User Count/Status:** text-xs, font-medium

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 3, 4, 6, and 8 (p-2, m-4, gap-6, etc.)

### Structure
- **Container:** Full viewport height (h-screen) with flex column
- **Header:** Fixed height h-16, border-b
- **Message Area:** flex-1 with overflow-y-auto
- **Input Area:** Fixed bottom, h-20, border-t
- **Sidebar (if used):** w-64 on desktop, hidden on mobile

### Responsive Breakpoints
- Mobile-first: Full-width single panel
- md: (768px+) Optional sidebar for online users
- Container max-width: Full viewport (no max-w constraints for utility apps)

---

## Component Library

### 1. Chat Header
- App title/logo on the left
- Online users count badge (e.g., "🟢 3 online") on the right
- Clean horizontal divider below

### 2. Message Bubbles
**Sent Messages (Right-aligned):**
- Background: accent color (blue)
- Text: white
- Rounded: rounded-2xl rounded-tr-sm (chat bubble tail effect)
- Padding: px-4 py-2
- Max-width: max-w-xs to max-w-md
- Margin: ml-auto (float right)

**Received Messages (Left-aligned):**
- Background: neutral gray
- Text: primary text color
- Rounded: rounded-2xl rounded-tl-sm
- Username above message: text-xs, font-semibold, mb-1
- Max-width: max-w-xs to max-w-md

**Message Layout:**
- Gap between messages: gap-3 to gap-4
- Timestamp: Below or beside bubble, text-xs, opacity-60
- Avatar/Initial: Optional 8x8 circle with user's first letter

### 3. Message Input
- Full-width input field with px-4 py-3
- Background: slightly elevated (bg-secondary)
- Border: subtle border on focus (ring-2 ring-accent)
- Send button: Positioned inside input (absolute right-2) or adjacent
- Icon: Paper plane or arrow from Heroicons
- Placeholder: "Type a message..." with reduced opacity

### 4. User List Sidebar (Desktop)
- Fixed width w-64
- Border-left divider
- User items: flex with avatar/initial + username
- Online indicator: Small green dot (h-2 w-2 rounded-full bg-green-400)
- Padding: p-4 with gap-2 between users

### 5. Username Modal/Input
- Centered modal (max-w-sm) on app load if no username
- Simple input field + "Join Chat" button
- Blur backdrop (backdrop-blur-sm bg-black/50)

### 6. Empty State
- Centered in message area when no messages
- Icon from Heroicons (chat-bubble or message)
- Text: "No messages yet. Start the conversation!"
- Muted color scheme

---

## Interaction Patterns

**Message Send:**
- Enter key or click send button
- Brief fade-in animation for new messages (optional: animate-in)
- Auto-scroll to bottom on new message

**Auto-Scroll:**
- Messages container: ref for scroll behavior
- Smooth scroll to bottom on message receive
- Subtle indicator when scrolled up ("New messages ↓" sticky button)

**Typing Indicators:** 
- Optional: "User is typing..." at message area bottom
- Animated dots (...) with pulse effect

**Focus States:**
- Input field: Clear ring-2 focus state with accent color
- Send button: Subtle hover brightness increase

---

## Accessibility

- Maintain semantic HTML (main, section, form)
- ARIA labels for icon buttons ("Send message")
- Keyboard navigation: Tab through input and buttons
- Color contrast: WCAG AA compliant (especially message text)
- Dark mode consistent across all components including inputs

---

## Critical Design Notes

**No Hero Section:** This is a utility application - launch directly into the chat interface

**Viewport Strategy:**
- Full h-screen utilization with sticky header/footer
- Message area uses remaining space (flex-1)
- No forced 100vh sections - natural content flow

**Visual Hierarchy:**
- Messages are primary focus (largest text, clear bubbles)
- Meta info (timestamps, usernames) secondary (smaller, muted)
- UI chrome (header, input) minimal and non-distracting

**Performance:**
- Use Heroicons (one library) via CDN for send/user icons
- No heavy animations - simple fades only
- Optimize for real-time updates (no layout shifts)

**Images:** None required - this is a text-based utility interface

---

## Final Design Philosophy

**Clarity over decoration:** Every pixel serves the conversation. Clean message bubbles, readable typography, and instant visual distinction between sent/received messages create a frictionless chat experience. The design gets out of the way, letting users focus on real-time communication.