import React from 'react'
import MacWindow from './MacWindow'

const Spotify = ({windowName,setWindowsState}) => {
    return (
        <MacWindow windowName={windowName} setWindowsState={setWindowsState} width='25vw'>
            <div className='spotify-window'>
                <iframe
                    data-testid="embed-iframe"
                    src="https://open.spotify.com/embed/album/0Rkv5iqjF2uenfL0OVB8hg?utm_source=generator&theme=0"
                    width="100%" height="352" frameBorder="0" allowFullScreen={true} allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
            </div>
        </MacWindow>
    )
}

export default Spotify