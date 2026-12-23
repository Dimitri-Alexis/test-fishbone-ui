import { format, type Cents } from "../libs/core/src/money.ts";

export const price = (amount: Cents): string => `<strong class="price">${format(amount)}</strong>`;
