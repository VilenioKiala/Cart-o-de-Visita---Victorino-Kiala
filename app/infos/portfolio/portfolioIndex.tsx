import React from "react";
import PortfolioWorkCard from "~/components/PortfolioWorkCard";
import tchiwekinha from "~/assets/images/TCHIWEKINHA_.jpg";
import tesourodameninadocunene from "~/assets/images/O-Tesouro-da-Menina-do-Cunene.jpg";
import cartoonmaradalva from "~/assets/images/1721923387150.jpg";
import instrucoesdeprocessos from "~/assets/images/468673020_1000238352122897_1015404899742141208_n.jpg";
import cartooncambingano from "~/assets/images/1721923387208.jpg";
import cartoon2021 from "~/assets/images/135197388_1552947341555078_7646840134862998730_n.jpg";
import combateaoscrimes from "~/assets/images/479888344_2674109542772180_6979965104491727192_n.jpg";
import cartoon from "~/assets/images/137278712_1560964284086717_808354287946452076_n.jpg";
import { motion } from "motion/react";
import type { Route } from "../+types/layout";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Portfólio - Victorino Kiala" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function portfolioIndex() {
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

      <PortfolioWorkCard
        image={cartoonmaradalva}
        description="I would like to automatically format TypeScript code using the build-in formatter when I save a file in Visual Studio Code."
        title="Cartoon Da Mara D'Alva"
        workType="Cartoon"
      />

      <PortfolioWorkCard
        image={instrucoesdeprocessos}
        description="I would like to automatically format TypeScript code using the build-in formatter when I save a file in Visual Studio Code."
        title="Instruções de Processos Disciplinares"
        workType="Paginação e Design"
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
        image={combateaoscrimes}
        description="I would like to automatically format TypeScript code using the build-in formatter when I save a file in Visual Studio Code."
        title="O Combate Aos Crimes De Branqueamento de Capitais e de Financiamento ao Terrorismo"
        workType="Paginação e Design"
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
