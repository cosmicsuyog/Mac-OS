import React from 'react'
import MacWindow from './MacWindow'
import Markdown from 'react-markdown'
import SyntaxHighlighter from 'react-syntax-highlighter'
import { atelierDuneDark } from 'react-syntax-highlighter/dist/cjs/styles/hljs'
import "./note.scss"
import { useState, useEffect } from "react"


const Note = () => {
    const [markdown, SetMarkdown] = useState(null)

    useEffect(() => {
        fetch("/note.txt")
            .then(res => res.text())
            .then(text => SetMarkdown(text))

    }, [])
    return (
        <MacWindow>
            <div className="note-window">
                {markdown ? <SyntaxHighlighter language='typescript' style={atelierDuneDark} >{markdown}</SyntaxHighlighter> : <p>Loading...</p>}
            </div>
        </MacWindow>
    )
}

export default Note