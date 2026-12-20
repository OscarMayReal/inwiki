"use client"

import { Plate, usePlateEditor } from "platejs/react"
import type { Value } from "platejs"

import { EditorKit } from "@/components/editor/editor-kit"
import { EditorToolbar } from "@/components/editor/editor-toolbar"
import { Editor, EditorContainer } from "@/components/editor"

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
