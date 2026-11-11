import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/index.tsx"),
    route("grass", "routes/grass/layout.tsx", [
        index("routes/grass/index.tsx"),
        route("policies/privacy", "routes/grass/privacy.tsx"),
        route("policies/terms", "routes/grass/terms.tsx"),
        route("delete-my-account", "routes/grass/delete-account.tsx"),
    ]),
] satisfies RouteConfig;
