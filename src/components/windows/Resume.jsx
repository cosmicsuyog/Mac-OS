import React from 'react'
import MacWindow from './MacWindow'
import "./resume.scss"

const Resume = ({windowName,setWindowsState}) => {
    return (
        <MacWindow windowName={windowName} setWindowsState={setWindowsState}>
            <div className="resume-window">
                <iframe
                    src="/Resume.pdf"
                    title="Resume"
                    width="100%"
                    height="100%"
                    style={{ border: "none" }}
                />
            </div>
        </MacWindow>
    )
}

export default Resume