import { useState } from "react";
import { useTags } from "../../hooks/useTags";
import { createTagAPI } from "../../features/tags/tagsApi";
import { useQueryClient } from "@tanstack/react-query";

const TagsInput = ({ selectedTags, onChange }) => {
    const { data: tagsData } = useTags();
    const tags = tagsData?.tags || [];
    const [input, setInput] = useState("");
    const queryClient = useQueryClient();

    const addTag = async (tagName) => {
        tagName = tagName.trim();
        if (!tagName) return;

        // Check if tag already exists in our fetched list
        let tag = tags.find((t) => t.name.toLowerCase() === tagName.toLowerCase());

        if (!tag) {
            // Create new tag if it doesn't exist
            try {
                const res = await createTagAPI({ name: tagName });
                tag = res.data;
                queryClient.invalidateQueries(["tags"]); // refresh tags list
            } catch (error) {
                console.error("Failed to create tag:", error);
                // Optionally handle error (e.g. tag already exists but wasn't in our cache yet)
                return;
            }
        }

        // Add to selectedTags if not already selected
        if (tag && !selectedTags.find((t) => t._id === tag._id)) {
            onChange([...selectedTags, tag]);
        }
        setInput("");
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            addTag(input);
        }
    };

    const handleBlur = () => {
        if (input.trim()) {
            addTag(input);
        }
    };

    const removeTag = (tagId) => {
        onChange(selectedTags.filter((t) => t._id !== tagId));
    };

    const toggleTag = (tag) => {
        if (selectedTags.find((t) => t._id === tag._id)) {
            removeTag(tag._id);
        } else {
            onChange([...selectedTags, tag]);
        }
        setInput("");
    };

    // Filter suggestions based on input
    const suggestions = tags.filter(
        (t) =>
            t.name.toLowerCase().includes(input.toLowerCase()) &&
            !selectedTags.find((sel) => sel._id === t._id)
    );

    return (
        <div className="space-y-3">
            <label className="text-sm font-semibold text-gray-700">Tags</label>

            {/* Input Area */}
            <div className="relative">
                <div className="flex flex-wrap items-center gap-2 p-2 bg-gray-50 border border-gray-200 rounded-xl focus-within:ring-2 focus-within:ring-indigo-100 focus-within:border-indigo-400 transition-all">
                    {selectedTags.map((tag) => (
                        <span
                            key={tag._id}
                            className="flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium bg-indigo-100 text-indigo-700"
                        >
                            #{tag.name}
                            <button
                                type="button"
                                onClick={() => removeTag(tag._id)}
                                className="hover:text-indigo-900"
                            >
                                ×
                            </button>
                        </span>
                    ))}
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        onBlur={handleBlur}
                        placeholder={selectedTags.length === 0 ? "Type tag & hit Enter..." : ""}
                        className="flex-1 min-w-[80px] bg-transparent text-sm focus:outline-none placeholder:text-gray-400"
                    />
                </div>

                {/* Suggestions Dropdown */}
                {input && suggestions.length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-100 rounded-xl shadow-lg z-50 max-h-40 overflow-y-auto">
                        {suggestions.map((tag) => (
                            <button
                                key={tag._id}
                                type="button"
                                onClick={() => toggleTag(tag)}
                                className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 flex items-center justify-between group"
                            >
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                                    <span className="text-gray-700 group-hover:text-indigo-700">{tag.name}</span>
                                </div>
                                <span className="text-xs text-gray-400">Select</span>
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Recommended Tags (if input is empty) */}
            {!input && tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {tags.filter(t => !selectedTags.find(sel => sel._id === t._id)).slice(0, 5).map(tag => (
                        <button
                            key={tag._id}
                            type="button"
                            onClick={() => toggleTag(tag)}
                            className="px-2 py-1 text-xs text-gray-500 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-indigo-200 hover:text-indigo-600 transition-colors"
                        >
                            #{tag.name}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default TagsInput;
