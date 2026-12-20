"use client"

import { TrailingBlockPlugin, type Value } from "platejs"
import { type TPlateEditor, useEditorRef } from "platejs/react"

import { BasicBlocksKit } from "@/components/editor/plugins/basic-blocks-kit"
import { BasicMarksKit } from "@/components/editor/plugins/basic-marks-kit"
import { ListKit } from "@/components/editor/plugins/list-kit"

export const EditorKit = [
  ...BasicBlocksKit,
  ...BasicMarksKit,
  ...ListKit,
  TrailingBlockPlugin,
]

export type MyEditor = TPlateEditor<Value, (typeof EditorKit)[number]>

export const useEditor = () => useEditorRef<MyEditor>()
