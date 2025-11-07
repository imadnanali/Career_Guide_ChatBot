import { useContext, useEffect, useRef, useState } from "react";
import ChatBotContext from "../context/ChatBotContext";

function Chatbot({ initialPrompt = null, isOpenFromParent = false, onClose }) {
    const { user, promptUser } = useContext(ChatBotContext);
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);
    const processedPromptRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Control chatbot open state from parent
    useEffect(() => {
        if (isOpenFromParent) {
            setIsOpen(true);
        }
    }, [isOpenFromParent]);

    // Add welcome message when opened
    useEffect(() => {
        if (isOpen && messages.length === 0) {
            setMessages([
                {
                    type: "bot",
                    text: `Hello ${user?.username || "there"}! 👋 I'm your Career Guidance Assistant. I'm here to help you with career-related questions${user?.classes ? ` for Class ${user.classes}` : ""
                        }. Ask me anything about careers, streams, or educational paths!`
                }
            ]);
        }
    }, [isOpen, user]);

    // Handle initial prompt from landing page
    useEffect(() => {
        if (initialPrompt && initialPrompt !== processedPromptRef.current) {
            processedPromptRef.current = initialPrompt;
            setIsOpen(true); // ensure chatbot is open
            // small delay to make sure the chat window renders before sending
            setTimeout(() => {
                handleSend(initialPrompt);
            }, 500);
        }
    }, [initialPrompt]);

    const handleSend = async (customPrompt = null) => {
        const promptText = customPrompt || input.trim();
        if (!promptText) return;

        // Add user message
        const userMessage = { type: "user", text: promptText };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setLoading(true);

        try {
            const response = await promptUser(promptText);

            // Add bot response
            setMessages((prev) => [
                ...prev,
                { type: "bot", text: response.data || response.message }
            ]);
        } catch (error) {
            setMessages((prev) => [
                ...prev,
                {
                    type: "bot",
                    text: "Sorry, I encountered an error. Please try again."
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleClose = () => {
        setIsOpen(false);
        if (onClose) {
            onClose();
        }
    };

    return (
        <>
            {/* Floating Chat Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-6 right-6 cursor-pointer bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 transition-all hover:scale-110 z-50"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                        />
                    </svg>
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-gray-200">
                    {/* Header */}
                    <div className="bg-indigo-600 text-white p-4 rounded-t-2xl flex justify-between items-center">
                        <div>
                            <h3 className="font-semibold">Career Guidance Bot</h3>
                            <p className="text-xs text-indigo-100">
                                Ask me about careers!
                            </p>
                        </div>
                        <button
                            onClick={handleClose}
                            className="hover:bg-indigo-700 cursor-pointer p-1 rounded transition-colors"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {messages.map((msg, index) => (
                            <div
                                key={index}
                                className={`flex ${msg.type === "user"
                                    ? "justify-end"
                                    : "justify-start"
                                    }`}
                            >
                                <div
                                    className={`max-w-[80%] p-3 rounded-lg ${msg.type === "user"
                                        ? "bg-indigo-600 text-white"
                                        : "bg-gray-100 text-gray-800"
                                        }`}
                                >
                                    <p className="text-sm whitespace-pre-wrap">
                                        {msg.text}
                                    </p>
                                </div>
                            </div>
                        ))}
                        {loading && (
                            <div className="flex justify-start">
                                <div className="bg-gray-100 p-3 rounded-lg">
                                    <div className="flex space-x-2">
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="p-4 border-t border-gray-200">
                        <div className="flex space-x-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Ask about careers..."
                                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                                disabled={loading}
                            />
                            <button
                                onClick={() => handleSend()}
                                disabled={loading || !input.trim()}
                                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-indigo-400 disabled:cursor-not-allowed"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                >
                                    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default Chatbot;