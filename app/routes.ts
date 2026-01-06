import {
  type RouteConfig,
  index,
  layout,
  prefix,
  route,
} from "@react-router/dev/routes";

export default [
  layout("./infos/layout.tsx", [
    index("routes/home.tsx"),
    ...prefix("portfolio", [
      layout("./infos/portfolio/portfolioLayout.tsx", [
        index("./infos/portfolio/portfolioIndex.tsx"),
        route("ilustracoes", "./infos/portfolio/ilustracoes.tsx"),
        route("paginacao", "./infos/portfolio/paginacoes.tsx"),
        route("cartoons", "./infos/portfolio/cartoons.tsx"),
      ]),
    ]),
  ]),
] satisfies RouteConfig;
