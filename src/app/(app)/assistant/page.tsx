import { PageHeader } from '@/components/page-header';
import { ChatClient } from '@/components/assistant/chat-client';

export default function AssistantPage() {
  return (
    <div className="h-full">
      <PageHeader
        title="AI Health Assistant"
        description="Your personal agriculture expert. Ask me anything."
      />
      <ChatClient />
    </div>
  );
}
