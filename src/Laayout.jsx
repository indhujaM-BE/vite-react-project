import { useLayoutEffect, useRef, useState } from "react";

export default function Layout() {
  const boxRef = useRef(null);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const boxHeight = boxRef.current.getBoundingClientRect().height;
    setHeight(boxHeight);
  }, []);

  return (
    <div className="container mt-5">
      <div
        ref={boxRef}
        className="bg-primary text-white p-4"
      >
        Student Portal
      </div>

      <p>Box Height: {height}px</p>
    </div>
  );
}