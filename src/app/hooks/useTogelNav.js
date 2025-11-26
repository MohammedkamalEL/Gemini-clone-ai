import { useState } from "react";

export function useTogelNav(initilaValue = false) {
  const [value, setValue] = useState(initilaValue);
  const toggle = () => setValue((cruntValue) => !cruntValue);
  return [value,toggle]
}


