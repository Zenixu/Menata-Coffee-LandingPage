import { useCustomCursor } from "../hooks/useCustomCursor";

export default function CustomCursor() {
  const { cursorRef, followerRef } = useCustomCursor();

  return (
    <>
      <div
        ref={cursorRef as React.RefObject<HTMLDivElement>}
        className="custom-cursor hidden md:block"
      />
      <div
        ref={followerRef as React.RefObject<HTMLDivElement>}
        className="cursor-follower hidden md:block"
      />
    </>
  );
}
