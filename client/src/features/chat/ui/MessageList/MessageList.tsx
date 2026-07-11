import { useEffect, useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import MessageItem from '../MessageItem/MessageItem';
import { IMessageData } from '@/entities/chat';

interface IMessageListProps {
  messages: IMessageData[]
  user_id: number
}

const MessageList = ({ messages, user_id }: IMessageListProps ) => {
  const parentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    rowVirtualization.scrollToIndex(messages.length - 1);
  }, [messages.length]);

  const rowVirtualization = useVirtualizer({
    count: messages.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 50,
    overscan: 5,
  });

  return (
    <div ref={parentRef} style={{ height: '100%', overflow: 'auto' }}>
      <div style={{ height: `${rowVirtualization.getTotalSize()}px`, position: 'relative' }}>
        {rowVirtualization.getVirtualItems().map((virtualRow) => {
          const message = messages[virtualRow.index];

          return (
            <div
              key={message.id}
              ref={rowVirtualization.measureElement}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                transform: `translateY(${virtualRow.start}px)`,
              }}
            >
              <MessageItem isOwn={message.user_id === user_id}>{message.text}</MessageItem>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MessageList;
