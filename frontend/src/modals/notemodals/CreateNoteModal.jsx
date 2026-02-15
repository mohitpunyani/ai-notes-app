import { useState } from "react";
import { useCreateNote } from "../../hooks/useCreateNote";
import TagsInput from "../../components/notes-ui/TagsInput";
import RichTextEditor from "../../components/notes-ui/RichTextEditor";
import { useSummerizeNote, useGenerateTitle, useRewriteNote, useGenerateTags } from "../../hooks/useAiTools";
import { useTags } from "../../hooks/useTags";
import { createTagAPI } from "../../features/tags/tagsApi";

const CreateNoteModal = ({ onClose }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);

  const { data: existingTags = [] } = useTags();
  const { mutate, isLoading } = useCreateNote();

  const { mutate: summarize, isPending: isSummarizing } = useSummerizeNote();
  const { mutate: generateTitle, isPending: isGeneratingTitle } = useGenerateTitle();
  const { mutate: rewrite, isPending: isRewriting } = useRewriteNote();
  const { mutate: generateTags, isPending: isGeneratingTags } = useGenerateTags();

  const handleSummarize = () => {
    if (!content.trim()) return;
    summarize(content, {
      onSuccess: (response) => {
        const summary = response.data.summary;
        setContent((prev) => prev + `<br/><br/><strong>Summary:</strong> ${summary}`);
      },
    });
  };

  const handleGenerateTitle = () => {
    if (!content.trim()) return;
    generateTitle(content, {
      onSuccess: (response) => {
        setTitle(response.data.title);
      },
    });
  };

  const handleGenerateTags = () => {
    if (!content.trim()) return;
    generateTags(content, {
      onSuccess: (response) => {
        const tagString = response.data.tags;
        if (!tagString) return;

        const tagNames = tagString.split(',').map(t => t.trim()).filter(Boolean);
        const newSelectedTags = [];

        tagNames.forEach(name => {
          // Check if tag already exists (case-insensitive)
          const existing = existingTags.find(t => t.name.toLowerCase() === name.toLowerCase());
          if (existing) {
            newSelectedTags.push(existing);
          } else {
            // Create temp object for new tags
            newSelectedTags.push({ _id: `new-${name}`, name: name, isNew: true });
          }
        });

        // Merge with currently selected tags, avoiding duplicates
        setSelectedTags(prev => {
          const combined = [...prev];
          newSelectedTags.forEach(newTag => {
            if (!combined.find(c => c.name.toLowerCase() === newTag.name.toLowerCase())) {
              combined.push(newTag);
            }
          });
          return combined;
        });
      },
    });
  };

  const handleRewrite = () => {
    if (!content.trim()) return;
    rewrite(content, {
      onSuccess: (response) => {
        setContent(response.data.rewrittenText);
      },
    });
  };

  const handleSubmit = async () => {
    if (!title.trim()) return;

    // Process tags: create new ones if needed
    const finalTagIds = [];
    for (const tag of selectedTags) {
      if (tag.isNew) {
        try {
          const res = await createTagAPI({ name: tag.name });
          finalTagIds.push(res.data._id);
        } catch (err) {
          console.error("Failed to create auto-generated tag:", tag.name, err);
        }
      } else {
        finalTagIds.push(tag._id);
      }
    }

    mutate(
      {
        title,
        content,
        tags: finalTagIds
      },
      {
        onSuccess: () => {
          onClose();
          setTitle("");
          setContent("");
          setSelectedTags([]);
        },
      }
    );
  };

  const isAiLoading = isSummarizing || isGeneratingTitle || isRewriting || isGeneratingTags;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      <div
        className="relative w-full max-w-lg glass top-30 rounded-3xl shadow-2xl animate-scale-in overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1.5 bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500" />

        <div className="flex items-center justify-between px-7 pt-6 pb-2">
          <div>
            <h2 className="text-2xl font-extrabold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Create Note
            </h2>
            <p className="text-sm text-gray-500 mt-0.5">Capture your thoughts ✨</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-all duration-300"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="px-7 py-5 space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Title</label>
            <div className="relative">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Give your note a title…"
                className="w-full border-2 border-gray-200 bg-gray-50/80 rounded-xl pl-4 pr-24 py-3 text-sm
                          focus:outline-none focus:border-indigo-500 focus:bg-white input-glow
                          transition-all duration-300 placeholder:text-gray-400"
                autoFocus
              />
              <button
                type="button"
                onClick={handleGenerateTitle}
                disabled={isAiLoading || !content.trim()}
                className="font-bold absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1.5 text-xs  text-white bg-linear-to-r from-purple-500 to-indigo-500 rounded-lg shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                title="Generate title from content"
              >
                {isGeneratingTitle ? (
                  <svg className="w-3 h-3 font-bold animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                ) : (
                  "✨ Auto Title"
                )}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-gray-700">Content</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleRewrite}
                  disabled={isAiLoading || !content.trim()}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-emerald-700 bg-emerald-100 hover:bg-emerald-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors shadow-sm"
                >
                  {isRewriting ? "Rewriting..." : "✨ Rewrite"}
                </button>

                <button
                  type="button"
                  onClick={handleSummarize}
                  disabled={isAiLoading || !content.trim()}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-indigo-700 bg-indigo-100 hover:bg-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors shadow-sm"
                >
                  {isSummarizing ? "Thinking..." : "📝 Summarize"}
                </button>
              </div>
            </div>
            <RichTextEditor
              content={content}
              onChange={setContent}
            />
          </div>

          <div className="space-y-2">
            <TagsInput
              selectedTags={selectedTags}
              onChange={setSelectedTags}
            />
            <div className="flex">
              <button
                type="button"
                onClick={handleGenerateTags}
                disabled={isAiLoading || !content.trim()}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-purple-700 bg-purple-100 hover:bg-purple-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors shadow-sm"
              >
                {isGeneratingTags ? "Generating..." : "✨ Generate Tags"}
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-7 py-5 border-t border-gray-100 bg-gray-50/50">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100 rounded-xl transition-all duration-300"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={isLoading || !title.trim()}
            className="px-7 py-2.5 text-sm font-bold text-white bg-linear-to-r from-indigo-600 to-purple-600 rounded-xl
                       shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/35
                       hover:scale-105 active:scale-[0.98]
                       disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100
                       transition-all duration-300"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Creating…
              </span>
            ) : "Create Note"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateNoteModal;
