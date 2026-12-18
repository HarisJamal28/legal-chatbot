import { useState } from "react";
import Sidebar from "../components/chat/Sidebar";
import ChatWindow from "../components/chat/ChatWindow";
import UpgradeModal from "../components/chat/UpgradeModal";
import useTitle from "../lib/useTitle";

export default function ChatPage() {
  useTitle("Chat | AILegalChatbot");
  const [open, setOpen] = useState(false); // mobile drawer
  return (
    <div className="app">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <ChatWindow onOpenSidebar={() => setOpen(true)} />
      <UpgradeModal />
    </div>
  );
}
