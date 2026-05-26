import React, { useState } from 'react'

const Sample = () => {

    const [click, setClick] = useState(false);

    return (
        <>
            {
                click ? (
                    
                    <div className='min-h-screen border-2 bg-amber-300 flex justify-center items-center'>
                        <button
                            onClick={() => setClick(!click)}
                            className='h-15 border-2 w-50 rounded-2xl flex justify-center items-center'
                        >
                            off
                        </button>
                    </div>
                ) : (
                    <div className='min-h-screen border-2 flex justify-center items-center'>
                        <button
                            onClick={()=> setClick(!click)}
                            className='h-15 border-2 w-50 rounded-2xl flex justify-center items-center'
                        >
                            on
                        </button>
                    </div>
                )
            }
        </>
    )
}

export default Sample