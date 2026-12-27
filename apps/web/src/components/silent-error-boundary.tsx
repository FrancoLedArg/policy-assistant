"use client";

import { catchError } from "next/error";

/** Hides its children if they fail. Only for content the page can go without. */
export const SilentErrorBoundary = catchError(() => null);
