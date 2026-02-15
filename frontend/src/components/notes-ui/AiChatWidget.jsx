import { useState, useRef, useEffect } from "react";
import { useChatAssistant } from "../../hooks/useAiTools";

const AiChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);
    const [messages, setMessages] = useState([
        { role: "ai", content: "Hi! I'm your productivity assistant. How can I help you today?" }
    ]);
    const [input, setInput] = useState("");
    const messagesEndRef = useRef(null);

    const { mutate: sendMessage, isPending } = useChatAssistant();

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen, isExpanded]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMessage = { role: "user", content: input };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");

        sendMessage(input, {
            onSuccess: (res) => {
                const aiMessage = { role: "ai", content: res.data.reply };
                setMessages((prev) => [...prev, aiMessage]);
            },
            onError: () => {
                setMessages((prev) => [
                    ...prev,
                    { role: "ai", content: "Sorry, I encountered an error. Please try again." }
                ]);
            }
        });
    };

    return (
        <div className={`fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4 font-sans`}>

            {/* Chat Window */}
            {isOpen && (
                <div
                    className={`
            bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden 
            animate-scale-in origin-bottom-right transition-all duration-300 ease-in-out
            ${isExpanded ? 'w-[500px] h-[650px] md:w-[600px] md:h-[700px]' : 'w-80 h-[500px]'}
            max-w-[calc(100vw-2rem)] max-h-[calc(100vh-6rem)]
          `}
                >

                    {/* Header */}
                    <div className="bg-linear-to-r from-indigo-600 via-purple-600 to-indigo-600 p-4 flex justify-between items-center text-white shrink-0">
                        <div className="flex items-center gap-2">
                            <div className="bg-white/20 p-1.5 rounded-lg backdrop-blur-sm">
                                <span className="text-lg">🤖</span>
                            </div>
                            <div>
                                <h3 className="font-bold text-sm">AI Assistant</h3>
                                <p className="text-[10px] text-indigo-100 opacity-90">Always here to help</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-1">
                            {/* Expand/Collapse Button */}
                            <button
                                onClick={() => setIsExpanded(!isExpanded)}
                                className="hover:bg-white/20 p-1.5 rounded-lg transition-colors text-indigo-100 hover:text-white"
                                title={isExpanded ? "Collapse" : "Expand"}
                            >
                                {isExpanded ? (
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg> // Simple shrink icon
                                ) : (
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V7a3 3 0 013-3h10a3 3 0 013 3v1m-4 4l-4-4m0 0l-4 4m4-4v12" /></svg> // Simple expand icon
                                )}
                            </button>
                            {/* Close Button */}
                            <button
                                onClick={() => setIsOpen(false)}
                                className="hover:bg-white/20 p-1.5 rounded-lg transition-colors text-indigo-100 hover:text-white"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/80 custom-scrollbar">
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                            >
                                <div
                                    className={`max-w-[85%] px-4 py-3 text-sm shadow-sm leading-relaxed ${msg.role === "user"
                                            ? "bg-linear-to-br from-indigo-500 to-purple-600 text-white rounded-2xl rounded-br-none"
                                            : "bg-white border border-gray-100 text-gray-700 rounded-2xl rounded-bl-none"
                                        }`}
                                >
                                    {msg.content}
                                </div>
                            </div>
                        ))}
                        {isPending && (
                            <div className="flex justify-start">
                                <div className="bg-white border border-gray-200 px-4 py-3 rounded-2xl rounded-bl-none shadow-sm flex gap-1.5 items-center max-w-[85%]">
                                    <span className="text-xs text-gray-400 font-medium mr-1">Thinking</span>
                                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce"></span>
                                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce delay-75"></span>
                                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce delay-150"></span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-3 bg-white border-t border-gray-100">
                        <div className="flex items-end gap-2 bg-gray-50 border border-gray-200 rounded-2xl p-2 focus-within:ring-2 focus-within:ring-indigo-100 focus-within:border-indigo-400 transition-all shadow-inner">
                            <textarea
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSend();
                                    }
                                }}
                                placeholder="Ask me anything..."
                                rows={1}
                                className="flex-1 bg-transparent border-none text-sm focus:ring-0 resize-none max-h-32 py-2 px-2 text-gray-700 placeholder:text-gray-400 min-h-[40px]"
                                style={{ minHeight: '40px' }}
                            />
                            <button
                                onClick={handleSend}
                                disabled={isPending || !input.trim()}
                                className="p-2 mb-0.5 bg-linear-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:shadow-lg hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-200"
                            >
                                <svg className="w-5 h-5 translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                            </button>
                        </div>
                        <div className="text-center mt-1">
                            <p className="text-[10px] text-gray-400">Powered by AI • Shifts+Enter for new line</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Floating Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`
            relative group flex items-center justify-center
            bg-linear-to-r from-indigo-600 to-purple-600 text-white 
            shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50
            transition-all duration-300 z-50 overflow-hidden
            ${isOpen ? 'w-12 h-12 rounded-full rotate-90 scale-90 opacity-0 pointer-events-none absolute' : 'w-14 h-14 rounded-full hover:scale-110'}
        `}
            >
                <span className="text-2xl group-hover:rotate-12 transition-transform duration-300">🤖</span>
            </button>

            {/* Close Button (replaces floating button when open) */}
            {isOpen && (
                <button
                    onClick={() => setIsOpen(false)}
                    className="w-12 h-12 bg-white text-gray-500 rounded-full shadow-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 hover:text-red-500 hover:rotate-90 transition-all duration-300 absolute bottom-0 right-0 z-40"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
            )}
        </div>
    );
};

export default AiChatWidget;
