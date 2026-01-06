import React from "react";
import { Outlet, useNavigate } from "react-router";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";

export default function PortfolioLayout() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col gap-y-4">
      <Select
        defaultValue="#"
        onValueChange={(value) => navigate(`/portfolio/${value}`)}
      >
        <SelectTrigger className="w-full bg-white">
          <SelectValue placeholder="Selecione o que quer ver:" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="#">Todos</SelectItem>
          <SelectItem value="ilustracoes">Ilustrações</SelectItem>
          <SelectItem value="paginacao">Paginações e Design</SelectItem>
          <SelectItem value="cartoons">Cartoons</SelectItem>
        </SelectContent>
      </Select>
      <Outlet />
    </div>
  );
}
