import React, { useState } from 'react'

const a = {
    html: "this is html content.",
    css: "this is css content.",
    js: "this is js content."
}

const Sample2 = () => {

    const [content, setContent] = useState("")

    const handleClick = (e) => {
        setContent(e.target.textContent)
    }

    return (
        <div className='flex flex-col justify-center items-center'>

            <div className='flex gap-10 justify-center p-8 '>
                <button className='border-b-2' onClick={handleClick}>
                    html
                </button>

                <button className='border-b-2' onClick={handleClick}>
                    css
                </button>

                <button className='border-b-2' onClick={handleClick}>
                    js
                </button>
            </div>

            <div className='h-100 w-100 bg-amber-300 border-2 flex justify-center items-center text-black'>
                {a[content ]}
            </div>

        </div>
    )
}

export default Sample2