import React, { useState } from "react";

const Sample3 = () => {
  const [content, setContent] = useState("");

  return (
    <>
      <div className="flex justify-center p-25">
        <h1 onClick={() => setContent("HTML")} className="underline px-6 cursor-pointer">HTML</h1>

        <h1 onClick={() => setContent("CSS")} className="underline px-6 cursor-pointer">CSS</h1>

        <h1 onClick={() => setContent("JS")} className="underline px-6 cursor-pointer">JS</h1>
</div>

      <div className="h-screen flex justify-center">
        <div className="h-112.5 w-125 border border-black">
          
          {content === "HTML" && (
            <div>
              <p>
                HTML is used to create the structure of a website.
              </p>
            </div>
          )}

          {content === "CSS" && (
            <div>
              <p>
                CSS is used to style and design websites.
              </p>
            </div>
          )}

          {content === "JS" && (
            <div>
              <p>
                JavaScript is used to make websites interactive.
              </p>
            </div>
          )}

        </div>
      </div>
    </>
  );
};

export default Sample3;