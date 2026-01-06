import React, { type SetStateAction } from "react";

type ImageShowProps = {
  src: string;
  alt?: string;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
  show: boolean;
};

export default function ImageShow({ show, setShow, src, alt }: ImageShowProps) {
  return (
    <>
      {show && (
        <>
          <div
            className="fixed w-full bg-black opacity-50 h-screen z-40 left-0 top-0"
            onClick={() => setShow(false)}
          ></div>
          <div className="fixed z-50 w-full h-screen flex items-center top-0 left-0 justify-center">
            <button
              className="hover:opacity-80 transition-all absolute top-4 right-6 text-white"
              onClick={() => setShow(false)}
            >
              X
            </button>
            <img src={src} className="h-11/12" alt={alt} />
          </div>
        </>
      )}
    </>
  );
}
