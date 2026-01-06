import React from "react";
import PortfolioWorkCard from "~/components/PortfolioWorkCard";
import instrucoesdeprocessos from "~/assets/images/468673020_1000238352122897_1015404899742141208_n.jpg";
import combateaoscrimes from "~/assets/images/479888344_2674109542772180_6979965104491727192_n.jpg";
import { motion } from "motion/react";
import type { Route } from "../+types/layout";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Trabalhos de Paginação e Design - Victorino Kiala" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Paginacoes() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-12"
    >
      <PortfolioWorkCard
        image={instrucoesdeprocessos}
        description="I would like to automatically format TypeScript code using the build-in formatter when I save a file in Visual Studio Code."
        title="Instruções de Processos Disciplinares"
        workType="Paginação e Design"
      />
      <PortfolioWorkCard
        image={combateaoscrimes}
        description="I would like to automatically format TypeScript code using the build-in formatter when I save a file in Visual Studio Code."
        title="O Combate Aos Crimes De Branqueamento de Capitais e de Financiamento ao Terrorismo"
        workType="Paginação e Design"
      />
    </motion.div>
  );
}
