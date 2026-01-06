import React from "react";
import { Link } from "react-router";

export default function ContactLink({
  to,
  texto,
  icon,
}: {
  to: string;
  texto: string;
  icon: React.ReactNode;
}) {
  return (
    <Link to={to} target="_blank" className="flex gap-x-2 items-center">
      <div className="rounded-full bg-[#253881] p-1">
        <div className="border border-[#A01612] rounded-full">{icon}</div>
      </div>
      <p>{texto}</p>
    </Link>
  );
}
