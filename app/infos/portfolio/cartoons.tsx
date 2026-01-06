import React from "react";
import PortfolioWorkCard from "~/components/PortfolioWorkCard";
import cartoonmaradalva from "~/assets/images/1721923387150.jpg";
import cartooncambingano from "~/assets/images/1721923387208.jpg";
import cartoon2021 from "~/assets/images/135197388_1552947341555078_7646840134862998730_n.jpg";
import cartoon from "~/assets/images/137278712_1560964284086717_808354287946452076_n.jpg";
import { motion } from "motion/react";
import type { Route } from "../+types/layout";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Trabalhos de Cartoon - Victorino Kiala" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Cartoons() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-12"
    >
      <PortfolioWorkCard
        image={cartoonmaradalva}
        description="I would like to automatically format TypeScript code using the build-in formatter when I save a file in Visual Studio Code."
        title="Cartoon Da Mara D'Alva"
        workType="Cartoon"
      />
      <PortfolioWorkCard
        image={cartooncambingano}
        description="I would like to automatically format TypeScript code using the build-in formatter when I save a file in Visual Studio Code."
        title="Cartoon De Cambingano Miguel"
        workType="Cartoon"
      />
      <PortfolioWorkCard
        image={cartoon2021}
        description="I would like to automatically format TypeScript code using the build-in formatter when I save a file in Visual Studio Code."
        title="2021 tem que terminar logo!"
        workType="Cartoon"
      />
      <PortfolioWorkCard
        image={cartoon}
        description="I would like to automatically format TypeScript code using the build-in formatter when I save a file in Visual Studio Code."
        title="Os Certificados da 6ª Classe Desapareceram!😂😂"
        workType="Cartoon"
      />
    </motion.div>
  );
}
