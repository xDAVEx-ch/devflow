"use client";

import { ThemeProviderProps } from "next-themes";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import React from "react";

const ThemeProvider = ({ children, ...otherProps }: ThemeProviderProps) => {
  return <NextThemesProvider {...otherProps}>{children}</NextThemesProvider>;
};

export default ThemeProvider;
