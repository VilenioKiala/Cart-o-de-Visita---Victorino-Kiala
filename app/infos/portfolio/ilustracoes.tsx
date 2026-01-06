import React from "react";
import tchiwekinha from "~/assets/images/TCHIWEKINHA_.jpg";
import tesourodameninadocunene from "~/assets/images/O-Tesouro-da-Menina-do-Cunene.jpg";
import PortfolioWorkCard from "~/components/PortfolioWorkCard";
import { motion } from "motion/react";
import type { Route } from "../+types/layout";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Trabalhos de Ilustração - Victorino Kiala" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Ilustracoes() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-12"
    >
      <PortfolioWorkCard
        image={tchiwekinha}
        description="I would like to automatically format TypeScript code using the build-in formatter when I save a file in Visual Studio Code."
        title="Tchiwekinha - O menino Vencedor"
        workType="Ilustração"
      />

      <PortfolioWorkCard
        image={tesourodameninadocunene}
        description="I would like to automatically format TypeScript code using the build-in formatter when I save a file in Visual Studio Code."
        title="O Tesouro Da Menina do Cunene"
        workType="Ilustração"
      />
    </motion.div>
  );
}
