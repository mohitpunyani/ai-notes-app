import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import { useEffect } from 'react';

const MenuBar = ({ editor }) => {
    // ... (unchanged)
    if (!editor) {
        return null;
    }

    const buttons = [
        {
            label: 'Bold',
            icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 12h8a4 4 0 100-8H6v8zm0 0l4 8" /></svg>,
            action: () => editor.chain().focus().toggleBold().run(),
            isActive: editor.isActive('bold'),
        },
        {
            label: 'Italic',
            icon: <span className="font-serif italic font-bold text-sm">I</span>,
            action: () => editor.chain().focus().toggleItalic().run(),
            isActive: editor.isActive('italic'),
        },
        {
            label: 'Strike',
            icon: <span className="line-through font-bold text-sm">S</span>,
            action: () => editor.chain().focus().toggleStrike().run(),
            isActive: editor.isActive('strike'),
        },
        {
            label: 'Code',
            icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4M6 16l-4-4" /></svg>,
            action: () => editor.chain().focus().toggleCode().run(),
            isActive: editor.isActive('code'),
        },
        {
            label: 'Bullet List',
            icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h.01M4 12h.01M4 18h.01" /></svg>, // Simplified list icon
            action: () => editor.chain().focus().toggleBulletList().run(),
            isActive: editor.isActive('bulletList'),
        },
        {
            label: 'Ordered List',
            icon: <span className="font-bold text-xs">1.</span>,
            action: () => editor.chain().focus().toggleOrderedList().run(),
            isActive: editor.isActive('orderedList'),
        }
    ];

    return (
        <div className="flex items-center gap-1 p-2 border-b border-gray-100 bg-gray-50/50">
            {buttons.map((btn, index) => (
                <button
                    key={index}
                    onClick={btn.action}
                    className={`p-1.5 rounded-lg transition-colors ${btn.isActive
                        ? 'bg-indigo-100 text-indigo-600'
                        : 'text-gray-500 hover:bg-gray-200 hover:text-gray-700'
                        }`}
                    title={btn.label}
                    type="button"
                >
                    {btn.icon}
                </button>
            ))}
        </div>
    );
};

const RichTextEditor = ({ content, onChange }) => {
    const editor = useEditor({
        extensions: [
            StarterKit,
            Placeholder.configure({
                placeholder: 'Start writing...',
                emptyEditorClass: 'is-editor-empty', // Helper class for customization if needed
            }),
        ],
        content: content,
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
        editorProps: {
            attributes: {
                class: 'prose prose-sm sm:prose-base focus:outline-none min-h-[150px] px-4 py-3 text-gray-700',
            },
        },
    });

    // 🟢 SYNC CONTENT UPDATES using ai 
    useEffect(() => {
        if (editor && content !== editor.getHTML()) {
            editor.commands.setContent(content);
        }
    }, [content, editor]);


    return (
        <div className="w-full border-2 border-gray-200 bg-white/50 rounded-xl overflow-hidden focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/10 transition-all duration-300">
            <MenuBar editor={editor} />
            <EditorContent editor={editor} />
            <style>{`
        .ProseMirror p.is-editor-empty:first-child::before {
          color: #9ca3af;
          content: attr(data-placeholder);
          float: left;
          height: 0;
          pointer-events: none;
        }
        .ProseMirror {
            min-height: 120px;
        }
      `}</style>
        </div>
    );
};

export default RichTextEditor;
