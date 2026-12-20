"use client"

import { Plate, usePlateEditor } from "platejs/react"
import type { Value } from "platejs"

import { EditorKit } from "@/components/editor/editor-kit"
import { EditorToolbar } from "@/components/editor/editor-toolbar"
import { Editor, EditorContainer } from "@/components/editor"
import { useWebMCP } from "use-webmcp-tool"

export const EMPTY_EDITOR_VALUE: Value = [
  {
    type: "p",
    children: [{ text: "" }],
  },
]

const normalizeEditorValue = (value: unknown): Value =>
  Array.isArray(value) && value.length > 0
    ? (value as Value)
    : EMPTY_EDITOR_VALUE

export function PlateEditor({
  value = EMPTY_EDITOR_VALUE,
  setValue,
  viewOnly = false,
}: {
  value?: unknown
  setValue?: (value: Value) => void
  viewOnly?: boolean
}) {
  const editor = usePlateEditor({
    plugins: EditorKit,
    value: normalizeEditorValue(value),
  })

  useWebMCP({
    name: "get-content",
    description: "Get the content of the currently open page",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
    execute: async () => {
      return editor.children
    },
  })

  useWebMCP<{ content: Value }>({
    name: "write-content",
    description: "Replace the current page's editor content with a Plate document. Get the content first and preserve any content that should not change. Save the page afterwards to persist changes.",
    enabled: !viewOnly,
    inputSchema: {
      type: "object",
      properties: {
        content: {
          type: "array",
          description: "The complete Plate document, in the same format returned by get-content.",
          items: { type: "object" },
          minItems: 1,
        },
      },
      required: ["content"],
      additionalProperties: false,
    },
    execute: async ({ content }) => {
      const isNode = (node: unknown): boolean => {
        if (!node || typeof node !== "object" || Array.isArray(node)) return false
        const candidate = node as Record<string, unknown>
        if (typeof candidate.text === "string") return !('children' in candidate)
        return Array.isArray(candidate.children) && candidate.children.length > 0 && candidate.children.every(isNode)
      }

      if (!Array.isArray(content) || content.length === 0 || !content.every(
        (node) => isNode(node) && "children" in node
      )) {
        throw new Error("Content must be a non-empty Plate document containing valid nodes.")
      }

      editor.tf.setValue(content)
      setValue?.(editor.children)
      return "Content updated. Save the page to persist the changes."
    },
  })

  return (
    <Plate
      editor={editor}
      readOnly={viewOnly}
      onChange={(ev) => {
        setValue?.(ev.value)
      }}
    >
      {!viewOnly && <EditorToolbar />}
      <EditorContainer className="min-h-0 flex-1">
        <Editor placeholder="Start writing..." />
      </EditorContainer>
    </Plate>
  )
}
