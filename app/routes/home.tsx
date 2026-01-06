import { ContactInfos } from "~/infos/contactInfos";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Victorino Kiala - Cartão de Visita Digital" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return <ContactInfos />;
}
