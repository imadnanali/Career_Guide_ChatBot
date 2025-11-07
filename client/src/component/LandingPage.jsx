import { useContext, useState } from "react";
import ChatBotContext from "../context/ChatBotContext";
import Chatbot from "./Chatbot";

function LandingPage() {
    const { user, logout, promptUser } = useContext(ChatBotContext);
    const [selectedPrompt, setSelectedPrompt] = useState(null);

    const predefinedPrompts = [
        {
            id: 1,
            title: "Best Career Options After Class 10",
            prompt: "What are the best career options available after completing Class 10?",
            icon: "🎓"
        },
        {
            id: 2,
            title: "How to Choose a Stream",
            prompt: "How do I choose the right stream (Science/Commerce/Arts) after Class 10?",
            icon: "🤔"
        },
        {
            id: 3,
            title: "Science Stream Careers",
            prompt: "What career opportunities are available if I choose Science stream?",
            icon: "🔬"
        },
        {
            id: 4,
            title: "Commerce Stream Careers",
            prompt: "What career paths can I pursue with Commerce stream?",
            icon: "💼"
        },
        {
            id: 5,
            title: "Arts Stream Careers",
            prompt: "What are the career options in Arts/Humanities stream?",
            icon: "🎨"
        },
        {
            id: 6,
            title: "Vocational Courses",
            prompt: "What vocational courses are good after Class 10?",
            icon: "🛠️"
        }
    ];

    const handlePromptClick = (prompt) => {
        setSelectedPrompt(prompt);
    };

    return (
        <div className="min-h-screen bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50">
            {/* Header */}
            <header className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                Career Guidance Portal
                            </h1>
                            <p className="text-sm text-gray-600">
                                Welcome back, {user?.username}!
                            </p>
                        </div>
                        <button
                            onClick={logout}
                            className="px-4 py-2 bg-red-500 cursor-pointer text-white rounded-lg hover:bg-red-600 transition-colors"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Hero Section */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Discover Your Perfect Career Path
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        {user?.classes && (
                            <>
                                As a Class {user.classes} student interested in{" "}
                                {user.interest}, explore personalized career guidance
                                tailored just for you.
                            </>
                        )}
                    </p>
                </div>

                {/* User Info Card */}
                <div className="bg-white rounded-xl shadow-md p-6 mb-8 max-w-2xl mx-auto">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Your Profile
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-indigo-50 p-4 rounded-lg">
                            <p className="text-sm text-gray-600">Class</p>
                            <p className="text-xl font-semibold text-indigo-600">
                                {user?.classes || "N/A"}
                            </p>
                        </div>
                        <div className="bg-purple-50 p-4 rounded-lg">
                            <p className="text-sm text-gray-600">Interests</p>
                            <p className="text-xl font-semibold text-purple-600">
                                {user?.interest || "N/A"}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Predefined Prompts */}
                <div className="mb-12">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                        Quick Career Questions
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {predefinedPrompts.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => handlePromptClick(item.prompt)}
                                className="bg-white p-6 cursor-pointer rounded-xl shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 text-left"
                            >
                                <div className="text-4xl mb-3">{item.icon}</div>
                                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                                    {item.title}
                                </h4>
                                <p className="text-sm text-gray-600">
                                    Click to ask the chatbot
                                </p>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Additional Info Section */}
                <div className="bg-linear-to-r from-indigo-500 to-purple-600 rounded-xl shadow-xl p-8 text-white text-center">
                    <h3 className="text-2xl font-bold mb-4">
                        Need Personalized Guidance?
                    </h3>
                    <p className="text-lg mb-6">
                        Click the chat icon in the bottom right corner to start a
                        conversation with our AI Career Counselor!
                    </p>
                    <div className="flex justify-center space-x-4">
                        <div className="bg-white/20 cursor-pointer backdrop-blur px-6 py-3 rounded-lg">
                            <p className="font-semibold">24/7 Available</p>
                        </div>
                        <div className="bg-white/20 cursor-pointer backdrop-blur px-6 py-3 rounded-lg">
                            <p className="font-semibold">Career Focused</p>
                        </div>
                        <div className="bg-white/20 cursor-pointer backdrop-blur px-6 py-3 rounded-lg">
                            <p className="font-semibold">Personalized</p>
                        </div>
                    </div>
                </div>
            </main>

            {/* Chatbot Component */}
            <Chatbot
                initialPrompt={selectedPrompt}
                isOpenFromParent={!!selectedPrompt} // open chatbot when prompt selected
            />
        </div>
    );
}

export default LandingPage;