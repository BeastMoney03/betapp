
interface Message {
    id: string,
    text: string,
    sentBy: string,
    recivedBy: string,
    media?: {
        url:string,
        type:'image'|'video'
    }
    createdAt: Date,
    deletedAt: Date | null,
    editedAt: Date | null,
    seenAt: Date | null,
    sentAt: Date | null,
    chatid: string
}

interface chat {
    id: string,
    userId: string,
    userId2: string,
    messages: Message[]
}