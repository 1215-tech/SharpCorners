/*
 * SharpCorners — Vencord userplugin
 * Copyright (c) 2026 iris
 * SPDX-License-Identifier: MIT
 */

import definePlugin from "@utils/types";

import sharpStyle from "./sharp.css?managed";

export default definePlugin({
    name: "SharpCorners",
    description: "Squares off all Discord corners, scrollbars, avatars and status badges without changing colors or fonts.",
    authors: [{ name: "iris", id: 0n }],
    tags: ["Appearance", "Customisation"],
    managedStyle: sharpStyle
});
