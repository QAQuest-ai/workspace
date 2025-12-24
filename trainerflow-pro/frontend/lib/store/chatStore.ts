import { create } from 'zustand';

interface ChatMessage {
  id: string;
  senderId: string;
  senderType: 'trainer' | 'customer';
  content: string;
  messageType: 'text' | 'voice' | 'image' | 'video' | 'document';
  mediaUrl?: string;
  createdAt: string;
  isRead: boolean;
}

interface ChatRoom {
  id: string;
  trainerId: string;
  customerId: string;
  messages: ChatMessage[];
  unreadCount: number;
  lastMessage: ChatMessage | null;
}

interface ChatStore {
  chatRooms: Map<string, ChatRoom>;
  activeChatRoomId: string | null;
  isLoading: boolean;

  setChatRooms: (rooms: ChatRoom[]) => void;
  addChatRoom: (room: ChatRoom) => void;
  setActiveChatRoom: (roomId: string) => void;
  addMessage: (roomId: string, message: ChatMessage) => void;
  markAsRead: (roomId: string, messageIds: string[]) => void;
  setIsLoading: (loading: boolean) => void;
}

export const useChatStore = create<ChatStore>((set) => ({
  chatRooms: new Map(),
  activeChatRoomId: null,
  isLoading: false,

  setChatRooms: (rooms) => {
    const roomMap = new Map(rooms.map((r) => [r.id, r]));
    set({ chatRooms: roomMap });
  },

  addChatRoom: (room) => {
    set((state) => {
      const newRooms = new Map(state.chatRooms);
      newRooms.set(room.id, room);
      return { chatRooms: newRooms };
    });
  },

  setActiveChatRoom: (roomId) => {
    set({ activeChatRoomId: roomId });
  },

  addMessage: (roomId, message) => {
    set((state) => {
      const newRooms = new Map(state.chatRooms);
      const room = newRooms.get(roomId);
      if (room) {
        room.messages.push(message);
        room.lastMessage = message;
      }
      return { chatRooms: newRooms };
    });
  },

  markAsRead: (roomId, messageIds) => {
    set((state) => {
      const newRooms = new Map(state.chatRooms);
      const room = newRooms.get(roomId);
      if (room) {
        room.messages = room.messages.map((msg) =>
          messageIds.includes(msg.id) ? { ...msg, isRead: true } : msg
        );
        room.unreadCount = 0;
      }
      return { chatRooms: newRooms };
    });
  },

  setIsLoading: (isLoading) => set({ isLoading }),
}));
