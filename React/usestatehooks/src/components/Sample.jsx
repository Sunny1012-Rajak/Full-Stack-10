import { useEffect, useState } from "react";

const Sample = () => {
  const [text2, setText2] = useState("this is text");
  const [text, setText] = useState("NULL");
  const [text3, setText3] = useState("NULL");

  function taketext(e) {
    setText(e.target.value);
  }
  useEffect(()=>
  {
    console.log();
    
  })
  return (
    <>
      <div>Sample</div>
      <input
        type="text"
        name="sometext"
        id="someText"
        className="border"
        onChange={taketext}
      />

      <p>{text}</p>
    </>
  );
};

export default Sample;