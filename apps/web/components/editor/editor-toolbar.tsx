"use client"

import { ListStyleType, toggleList } from "@platejs/list"
import {
  Bold,
  Code,
  Heading1,
  Heading2,
  Italic,
  List,
  ListOrdered,
  Pilcrow,
  Redo2,
  Strikethrough,
  Underline,
  Undo2,
} from "lucide-react"
import { KEYS } from "platejs"
import { useEditorRef, useEditorSelector } from "platejs/react"
import type { ComponentType, MouseEvent, ReactNode } from "react"

const buttonClass =
  "inline-flex size-8 items-center justify-center rounded hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-40"

function ToolbarButton({
  label,
  onClick,
  children,
  disabled,
}: {
  label: string
  onClick: () => void
  children: ReactNode
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={buttonClass}
      disabled={disabled}
      onMouseDown={(event: MouseEvent<HTMLButtonElement>) =>
        event.preventDefault()
      }
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export function EditorToolbar() {
  const editor = useEditorRef()
  const canUndo = useEditorSelector(
    (current) => current.history.undos.length > 0,
    []
  )
  const canRedo = useEditorSelector(
    (current) => current.history.redos.length > 0,
    []
  )

  const setBlock = (type: string) => {
    editor.tf.withoutNormalizing(() => {
      for (const [, path] of editor.api.blocks({ mode: "lowest" })) {
        editor.tf.unsetNodes([KEYS.listType, "indent"], { at: path })
        editor.tf.setNodes({ type }, { at: path })
      }
    })
    editor.tf.focus()
  }

  const marks: {
    label: string
    type: string
    Icon: ComponentType<{ size?: number }>
  }[] = [
    { label: "Bold", type: KEYS.bold, Icon: Bold },
    { label: "Italic", type: KEYS.italic, Icon: Italic },
    { label: "Underline", type: KEYS.underline, Icon: Underline },
    { label: "Strikethrough", type: KEYS.strikethrough, Icon: Strikethrough },
    { label: "Inline code", type: KEYS.code, Icon: Code },
  ]

  return (
    <div
      role="toolbar"
      aria-label="Text formatting"
      className="flex shrink-0 flex-wrap items-center gap-1 border-b bg-background p-2"
    >
      <ToolbarButton
        label="Undo"
        disabled={!canUndo}
        onClick={() => editor.undo()}
      >
        <Undo2 size={16} />
      </ToolbarButton>
      <ToolbarButton
        label="Redo"
        disabled={!canRedo}
        onClick={() => editor.redo()}
      >
        <Redo2 size={16} />
      </ToolbarButton>
      <span className="mx-1 h-5 w-px bg-border" />
      <ToolbarButton label="Paragraph" onClick={() => setBlock(KEYS.p)}>
        <Pilcrow size={16} />
      </ToolbarButton>
      <ToolbarButton label="Heading 1" onClick={() => setBlock(KEYS.h1)}>
        <Heading1 size={16} />
      </ToolbarButton>
      <ToolbarButton label="Heading 2" onClick={() => setBlock(KEYS.h2)}>
        <Heading2 size={16} />
      </ToolbarButton>
      <span className="mx-1 h-5 w-px bg-border" />
      {marks.map(({ label, type, Icon }) => (
        <ToolbarButton
          key={type}
          label={label}
          onClick={() => {
            editor.tf.toggleMark(type)
            editor.tf.focus()
          }}
        >
          <Icon size={16} />
        </ToolbarButton>
      ))}
      <span className="mx-1 h-5 w-px bg-border" />
      <ToolbarButton
        label="Bulleted list"
        onClick={() => {
          toggleList(editor, { listStyleType: ListStyleType.Disc })
          editor.tf.focus()
        }}
      >
        <List size={16} />
      </ToolbarButton>
      <ToolbarButton
        label="Numbered list"
        onClick={() => {
          toggleList(editor, { listStyleType: ListStyleType.Decimal })
          editor.tf.focus()
        }}
      >
        <ListOrdered size={16} />
      </ToolbarButton>
    </div>
  )
}
